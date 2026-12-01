#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<long long> h(n), s(m);
    for (auto &v : h) cin >> v;
    for (auto &v : s) cin >> v;
    sort(h.begin(), h.end());   // hunger levels, least hungry first
    sort(s.begin(), s.end());   // laddoo sizes, smallest first
    int fed = 0;    // children h[0..fed-1] have eaten; h[fed] is the least hungry child still waiting
    int left = 0;   // laddoos too small for every child still waiting
    for (int j = 0; j < m; j++) {
        if (fed < n && s[j] >= h[fed]) {
            fed++;   // viz: give
        } else {
            left++;   // viz: skip
        }
    }
    cout << fed << '\n';
    return 0;
}
