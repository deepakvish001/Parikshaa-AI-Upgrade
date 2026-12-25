#include <bits/stdc++.h>
using namespace std;

typedef priority_queue<long long, vector<long long>, greater<long long>> Heap;

// The true value of a bend point is the stored one plus the offset; the points left of the lowest point are negated.
struct Part {
    Heap before, after;
    long long boff = 0, aoff = 0;
};

// Adds max(0, at - x) and returns how much the lowest value rises.
long long tilt(Heap& near_, long long noff, Heap& far_, long long foff, long long at) {
    long long place = near_.top() + noff;
    if (place >= at) {
        far_.push(-at - foff);
        return 0;
    }
    near_.pop();
    near_.push(at - noff);
    far_.push(-place - foff);
    return at - place;
}

// Lists are 1-based. Return the smallest number of complaints.
long long leastShift(int n, const vector<int>& wish, const vector<int>& parent, const vector<int>& low,
                     const vector<int>& high) {
    vector<Part> part(n + 1);
    for (int v = 1; v <= n; v++) {
        part[v].before.push(-wish[v]);
        part[v].after.push(wish[v]);
    }
    long long total = 0;
    for (int v = n; v > 1; v--) {
        Part &small = part[v], &big = part[parent[v]];  // viz: gate
        small.boff += high[v];
        small.aoff -= low[v];
        if (big.before.size() < small.before.size()) swap(big, small);
        while (!small.before.empty()) {
            big.before.push(small.before.top() + small.boff - big.boff);
            small.before.pop();
        }
        while (!small.after.empty()) {
            big.after.push(small.after.top() + small.aoff - big.aoff);
            small.after.pop();
        }
        long long l = -big.before.top() - big.boff, r = big.after.top() + big.aoff;
        if (l > r) {
            total += l - r;
            big.before.pop();
            big.after.pop();
            big.before.push(-r - big.boff);
            big.after.push(l - big.aoff);
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> wish(n + 1), parent(n + 1), low(n + 1), high(n + 1);
    for (int i = 1; i <= n; i++) cin >> wish[i];
    for (int i = 2; i <= n; i++) cin >> parent[i] >> low[i] >> high[i];
    cout << leastShift(n, wish, parent, low, high) << '\n';
    return 0;
}
