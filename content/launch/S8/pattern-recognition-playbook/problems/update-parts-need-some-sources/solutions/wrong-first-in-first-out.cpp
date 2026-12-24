#include <bits/stdc++.h>
using namespace std;

long long finishTime(const vector<int>& t, const vector<int>& k, const vector<vector<int>>& sources) {
    int n = t.size();
    vector<vector<int>> waiting(n);
    for (int i = 0; i < n; i++)
        for (int s : sources[i]) waiting[s - 1].push_back(i);
    vector<int> need = k;
    struct Line {
        deque<pair<long long, int>> q;
        void push(pair<long long, int> p) { q.push_back(p); }
        pair<long long, int> top() { return q.front(); }
        void pop() { q.pop_front(); }
        bool empty() { return q.empty(); }
    } heap;
    for (int i = 0; i < n; i++)
        if (need[i] == 0) heap.push({t[i], i});
    int finished = 0;
    long long last = 0;
    while (!heap.empty()) {
        auto [time, part] = heap.top();
        heap.pop();
        finished++, last = max(last, time);  // viz: done
        for (int other : waiting[part])
            if (--need[other] == 0) heap.push({time + t[other], other});
    }
    return finished == n ? last : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> t(n), k(n);
    vector<vector<int>> sources(n);
    for (int i = 0; i < n; i++) {
        int m;
        cin >> t[i] >> k[i] >> m;
        sources[i].resize(m);
        for (int& s : sources[i]) cin >> s;
    }
    cout << finishTime(t, k, sources) << '\n';
    return 0;
}
