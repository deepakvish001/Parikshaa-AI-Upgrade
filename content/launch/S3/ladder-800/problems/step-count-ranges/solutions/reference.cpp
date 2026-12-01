#include <bits/stdc++.h>
using namespace std;

// steps(x) = steps on days 1..x = (x / 7) full weeks + the first x % 7 days of a week.
// Days l..r, both included, are steps(r) - steps(l - 1). Values reach 10^17: long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long pre[8] = {0};
    for (int j = 0; j < 7; j++) {
        long long a;
        cin >> a;
        pre[j + 1] = pre[j] + a;
    }
    long long week = pre[7];
    int q;
    cin >> q;
    string out;
    for (int qi = 0; qi < q; qi++) {
        long long l, r;
        cin >> l >> r;
        long long upto_r = (r / 7) * week + pre[r % 7];                        // viz: upto-r
        long long upto_l = ((l - 1) / 7) * week + pre[(l - 1) % 7];            // viz: upto-l
        out += to_string(upto_r - upto_l) + "\n";                              // viz: answer
    }
    cout << out;
    return 0;
}
