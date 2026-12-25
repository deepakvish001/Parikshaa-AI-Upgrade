#include <bits/stdc++.h>
using namespace std;

// need[i] is the number of hearings of case i+1. Return n expected closing days.
vector<double> closingDays(int n, const vector<int>& need) {
    int top = *max_element(need.begin(), need.end());
    vector<int> cnt(top + 1, 0);
    for (int x : need) cnt[x]++;
    vector<double> row(top + 1, 0.0), total(top + 1, 0.0), own(top + 1, 0.0), answer;
    for (int a = 1; a <= top; a++) {
        double left = 0.0, add = 0.0;
        for (int b = 1; b <= top; b++) {
            left = (row[b] + left + 1.0) * 0.5;
            row[b] = left;
            add += cnt[b] * left;
        }
        total[a] = add;
        own[a] = row[a];  // viz: row
    }
    long long all = 0;
    for (int x : need) all += x;
    for (int x : need) answer.push_back((double)min(all, (long long)x * n));
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> need(n);
    for (int& x : need) cin >> x;
    for (double x : closingDays(n, need)) printf("%.7f ", x);
    printf("\n");
    return 0;
}
