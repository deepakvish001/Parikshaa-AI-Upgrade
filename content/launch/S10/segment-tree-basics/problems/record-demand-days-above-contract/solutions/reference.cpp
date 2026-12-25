#include <bits/stdc++.h>
using namespace std;

int width;
vector<int> top_, days;
vector<long long> sums;

// count and sum of the values that set a new record above limit
pair<int, long long> records(int node, int limit) {
    int found = 0;
    long long summed = 0;
    while (node < width) {
        if (top_[node] <= limit) return {found, summed};
        int left = 2 * node;
        if (top_[left] <= limit) {
            node = left + 1;
        } else {
            found += days[node];
            summed += sums[node];
            node = left;
        }
    }
    if (top_[node] > limit) {
        found++;
        summed += top_[node];
    }
    return {found, summed};
}

void pull(int node) {
    int left = 2 * node, right = left + 1;
    top_[node] = max(top_[left], top_[right]);
    auto res = records(right, top_[left]);
    days[node] = res.first;
    sums[node] = res.second;
}

// events[j] = {1, i, x, 0} day i becomes x, {2, l, r, h} question.
vector<pair<int, long long>> recordDays(const vector<int>& a, const vector<array<int, 4>>& events) {
    int n = a.size();
    width = 1;
    while (width < n) width *= 2;
    top_.assign(2 * width, 0);
    days.assign(2 * width, 0);
    sums.assign(2 * width, 0);
    for (int i = 0; i < n; i++) top_[width + i] = a[i];
    for (int node = width - 1; node > 0; node--) pull(node);
    vector<pair<int, long long>> answers;
    for (const auto& e : events) {
        if (e[0] == 1) {
            int node = width + e[1] - 1;
            top_[node] = e[2];
            for (node /= 2; node > 0; node /= 2) pull(node);
            continue;
        }
        vector<int> first, last;
        for (int lo = e[1] - 1 + width, hi = e[2] + width; lo < hi; lo /= 2, hi /= 2) {
            if (lo & 1) first.push_back(lo++);
            if (hi & 1) last.push_back(--hi);
        }
        first.insert(first.end(), last.rbegin(), last.rend());
        int h = e[3], record = h, found = 0;
        long long summed = 0;
        for (int node : first) {
            auto res = records(node, record);
            found += res.first;
            summed += res.second;
            record = max(record, top_[node]);  // viz: block
        }
        answers.push_back({found, summed - (long long)found * h});
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    vector<array<int, 4>> events(q);
    for (auto& e : events) cin >> e[0] >> e[1] >> e[2] >> e[3];
    for (const auto& res : recordDays(a, events)) cout << res.first << ' ' << res.second << '\n';
    return 0;
}
