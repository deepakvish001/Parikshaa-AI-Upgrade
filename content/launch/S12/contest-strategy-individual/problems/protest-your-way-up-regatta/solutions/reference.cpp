#include <bits/stdc++.h>
using namespace std;

int fewestProtests(long long score, long long gain, int place, const vector<int>& marks, const vector<int>& drops) {
    int n = marks.size();
    vector<long long> top(marks.begin(), marks.end()), low(n);
    for (int i = 0; i < n; i++) low[i] = marks[i] - drops[i];
    sort(top.begin(), top.end());
    sort(low.begin(), low.end());
    for (int k = 0; k <= n; k++) {
        long long mine = score + k * gain;
        int level = upper_bound(top.begin(), top.end(), mine) - top.begin();
        int fixable = upper_bound(low.begin(), low.end(), mine) - low.begin() - level;
        if (n - level - min(fixable, k) <= place - 1) return k;  // viz: try
    }
    return -1;
}

int main() {
    int n, place;
    long long score, gain;
    cin >> n >> score >> gain >> place;
    vector<int> marks(n), drops(n);
    for (int i = 0; i < n; i++) cin >> marks[i] >> drops[i];
    cout << fewestProtests(score, gain, place, marks, drops) << '\n';
    return 0;
}
