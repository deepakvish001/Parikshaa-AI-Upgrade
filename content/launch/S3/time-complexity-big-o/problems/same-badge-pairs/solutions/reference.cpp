#include <bits/stdc++.h>
using namespace std;

// f[v] = how many visitors wear badge v. 10^6 + 1 ints are about 4 MB.
// One badge can repeat 2 * 10^5 times, so f * (f - 1) and the answer need 64 bits.
const int MAXB = 1000000;
static int f[MAXB + 1];

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int top = 0;
    for (int i = 0; i < n; i++) {
        int x;
        cin >> x;
        f[x]++;                    // viz: count
        if (x > top) top = x;
    }
    long long pairs = 0;
    for (int v = 1; v <= top; v++) {
        if (f[v] >= 2) {
            pairs += 1LL * f[v] * (f[v] - 1) / 2;   // viz: add
        }
    }
    string out = to_string(pairs);   // viz: answer
    out += '\n';
    cout << out;
    return 0;
}
