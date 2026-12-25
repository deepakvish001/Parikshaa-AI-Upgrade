#include <bits/stdc++.h>
using namespace std;

int width;
vector<int> pushed, taken;
vector<long long> hoursOf;

void put(int node, int v) {
    pushed[node] = v > 0;
    taken[node] = v < 0 ? -v : 0;
    hoursOf[node] = v > 0 ? v : 0;
}

// hours of the k oldest slips that the block of this node leaves
long long oldest(int node, int k) {
    long long total = 0;
    while (node < width) {
        int left = 2 * node;
        int alive = pushed[left] - taken[left + 1];
        if (k <= alive) {
            node = left;
        } else {
            if (alive > 0) {
                total += hoursOf[node] - hoursOf[left + 1];
                k -= alive;
            }
            node = left + 1;
        }
    }
    return k ? total + hoursOf[node] : total;
}

void pull(int node) {
    int left = 2 * node, right = left + 1;
    int alive = pushed[left] - taken[right];
    if (alive > 0) {
        long long kept = oldest(left, alive);
        pushed[node] = alive + pushed[right];
        taken[node] = taken[left];
        hoursOf[node] = hoursOf[right] + kept;
    } else {
        pushed[node] = pushed[right];
        // taken can pass 2^31 when many crews take a lot, so it is capped
        taken[node] = (int)min<long long>(1000000000LL, (long long)taken[left] - alive);
        hoursOf[node] = hoursOf[right];
    }
}

// events[j] = {1, i, x} slot i becomes x, {2, l, r} question.
vector<long long> pendingHours(const vector<int>& slot, const vector<array<int, 3>>& events) {
    int n = slot.size();
    width = 1;
    while (width < n) width *= 2;
    pushed.assign(2 * width, 0);
    taken.assign(2 * width, 0);
    hoursOf.assign(2 * width, 0);
    for (int i = 0; i < n; i++) put(width + i, slot[i]);
    for (int node = width - 1; node > 0; node--) pull(node);
    vector<long long> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int node = width + e[1] - 1;
            put(node, e[2]);
            for (node /= 2; node > 0; node /= 2) pull(node);
            continue;
        }
        vector<int> first, last;
        for (int lo = e[1] - 1 + width, hi = e[2] + width; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first.push_back(lo++);
            if (hi & 1) last.push_back(--hi);
        }
        first.insert(first.end(), last.rbegin(), last.rend());
        int total = 0;
        long long waiting = 0;
        for (int i = (int)first.size() - 1; i >= 0; i--) {
            int node = first[i];
            long long alive = pushed[node] - waiting;  // viz: block
            if (alive > 0) {
                total += oldest(node, (int)alive);
                waiting = taken[node];
            } else {
                waiting = taken[node] - alive;
            }
        }
        answers.push_back(total);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> slot(n);
    for (int& x : slot) cin >> x;
    vector<array<int, 3>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2];
    for (long long x : pendingHours(slot, events)) cout << x << '\n';
    return 0;
}
