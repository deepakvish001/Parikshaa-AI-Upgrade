#include <bits/stdc++.h>
using namespace std;

// kinds[i] is true for a start line. Return the own time of each job 0..n-1.
vector<long long> selfTimes(int n, const vector<int>& ids, const vector<bool>& kinds, const vector<int>& times) {
    vector<long long> total(n, 0);
    vector<int> running;
    long long last = 0;
    for (size_t i = 0; i < ids.size(); i++) {
        long long t = times[i];
        if (kinds[i]) {
            if (!running.empty()) total[running.back()] += t - last;
            running.push_back(ids[i]);  // viz: push
            last = t;
        } else {
            total[running.back()] += t + 1 - last; running.pop_back();  // viz: pop
            last = t + 1;
        }
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> ids(m), times(m);
    vector<bool> kinds(m);
    for (int i = 0; i < m; i++) {
        string word;
        cin >> ids[i] >> word >> times[i];
        kinds[i] = word == "start";
    }
    vector<long long> total = selfTimes(n, ids, kinds, times);
    for (int i = 0; i < n; i++) cout << total[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
