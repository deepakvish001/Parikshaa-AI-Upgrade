#include <bits/stdc++.h>
using namespace std;

// The contest template: fast I/O, all output in 1 string printed once.
// Times reach about 10^17: keep every time in long long.
string out;

void solve(const vector<long long>& d1, const vector<long long>& s1,
           const vector<long long>& d2, const vector<long long>& s2) {
    // TODO: append every finish time (belt 1, then belt 2) and the longest idle stretch, 1 per line
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n1, n2;
    cin >> n1 >> n2;
    vector<long long> d1(n1), s1(n1), d2(n2), s2(n2);
    for (int i = 0; i < n1; i++) cin >> d1[i] >> s1[i];
    for (int j = 0; j < n2; j++) cin >> d2[j] >> s2[j];
    solve(d1, s1, d2, s2);
    cout << out;
    return 0;
}
