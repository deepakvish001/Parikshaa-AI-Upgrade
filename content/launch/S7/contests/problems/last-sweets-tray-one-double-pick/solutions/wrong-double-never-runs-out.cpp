#include <bits/stdc++.h>
using namespace std;

long long bestLead(const vector<int>& v) {
    int n = v.size();
    vector<vector<long long>> one(4, vector<long long>(n + 1, 0)), two = one, now = one;
    for (int length = 1; length <= n; length++) {
        for (int left = 0; left + length <= n; left++) {
            int right = left + length - 1;  // viz: part
            for (int mine = 0; mine < 2; mine++) {
                for (int his = 0; his < 2; his++) {
                    vector<long long>& after = one[his * 2 + mine];
                    long long best = max(v[left] - after[left + 1], v[right] - after[left]);
                    if (mine && length >= 2) {
                        vector<long long>& rest = two[his * 2 + mine];
                        best = max(best, v[left] + v[left + 1] - rest[left + 2]);
                        best = max(best, v[right] + v[right - 1] - rest[left]);
                    }
                    now[mine * 2 + his][left] = best;
                }
            }
        }
        two = one;
        one = now;
    }
    return one[3][0];
}

int main() {
    int n;
    cin >> n;
    vector<int> v(n);
    for (int& x : v) cin >> x;
    cout << bestLead(v) << '\n';
    return 0;
}
