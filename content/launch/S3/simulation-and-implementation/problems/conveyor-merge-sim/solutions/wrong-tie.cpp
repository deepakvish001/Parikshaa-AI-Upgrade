#include <bits/stdc++.h>
using namespace std;

// Wrong on purpose: the merge compares with < instead of <=, so when the 2 fronts arrived at the
// same moment, belt 2 goes first. The statement says belt 1 goes first on a tie.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n1, n2;
    cin >> n1 >> n2;
    vector<long long> a1(n1), s1(n1), a2(n2), s2(n2);
    long long t = 0;
    for (int i = 0; i < n1; i++) { long long d; cin >> d >> s1[i]; t += d; a1[i] = t; }
    t = 0;
    for (int j = 0; j < n2; j++) { long long d; cin >> d >> s2[j]; t += d; a2[j] = t; }
    vector<long long> f1(n1), f2(n2);
    int i = 0, j = 0;
    long long cur = 0, longest = 0;
    while (i < n1 || j < n2) {
        bool one = i < n1 && (j == n2 || a1[i] < a2[j]);
        long long arrive = one ? a1[i] : a2[j];
        long long size = one ? s1[i] : s2[j];
        long long start = max(cur, arrive);
        longest = max(longest, start - cur);
        cur = start + size;
        if (one) f1[i++] = cur;
        else f2[j++] = cur;
    }
    string out;
    for (long long f : f1) out += to_string(f) + '\n';
    for (long long f : f2) out += to_string(f) + '\n';
    out += to_string(longest) + '\n';
    cout << out;
    return 0;
}
