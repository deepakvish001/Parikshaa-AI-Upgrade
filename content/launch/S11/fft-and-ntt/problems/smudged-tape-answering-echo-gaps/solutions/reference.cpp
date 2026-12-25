#include <bits/stdc++.h>
using namespace std;

const int MOD = 998244353;

long long power(long long b, long long e) {
    long long r = 1;
    for (; e > 0; e >>= 1, b = b * b % MOD)
        if (e & 1) r = r * b % MOD;
    return r;
}

// Forward transform leaves the values in bit-reversed order; the inverse reads that order.
void ntt(vector<int>& a, bool inverse) {
    int n = a.size();
    vector<int> w(n);
    for (int h = 1; h < n; h *= 2) {
        long long step = power(3, (MOD - 1) / (2 * h)), cur = 1;
        if (inverse) step = power(step, MOD - 2);
        for (int j = 0; j < h; j++, cur = cur * step % MOD) w[h + j] = cur;
    }
    for (int k = 1; k < n; k *= 2) {
        int h = inverse ? k : n / (2 * k);
        for (int s = 0; s < n; s += 2 * h)
            for (int j = 0; j < h; j++) {
                int u = a[s + j], v = a[s + j + h];
                if (inverse) v = (long long)v * w[h + j] % MOD;
                int sum = u + v >= MOD ? u + v - MOD : u + v;
                int dif = u - v < 0 ? u - v + MOD : u - v;
                a[s + j] = sum;
                a[s + j + h] = inverse ? dif : (long long)dif * w[h + j] % MOD;
            }
    }
}

vector<int> multiply(vector<int> a, vector<int> b) {
    int size = a.size() + b.size() - 1, n = 1;
    while (n < size) n *= 2;
    a.resize(n);
    b.resize(n);
    ntt(a, false);
    ntt(b, false);
    long long scale = power(n, MOD - 2);
    for (int i = 0; i < n; i++) a[i] = (long long)a[i] * b[i] % MOD * scale % MOD;
    ntt(a, true);
    a.resize(size);
    return a;
}

// tape is made of '.', '-' and '?'. Return every possible gap in increasing order.
vector<int> echoGaps(const string& tape) {
    int n = tape.size();
    vector<int> dot(n), dash(n);
    for (int i = 0; i < n; i++) {
        dot[i] = tape[i] == '.';
        dash[i] = tape[i] == '-';
    }
    vector<int> backDot(dot.rbegin(), dot.rend()), backDash(dash.rbegin(), dash.rend());
    vector<int> dotDot = multiply(dot, backDot), dashDash = multiply(dash, backDash);
    vector<int> dotDash = multiply(dot, backDash), dashDot = multiply(dash, backDot);
    vector<int> out;
    for (int p = 1; p <= n; p++) {
        bool good = true, odd = true;  // viz: gap
        for (int d = p; d < n && good; d += p, odd = !odd) {
            int at = n - 1 + d;
            int pairs = odd ? dotDot[at] + dashDash[at] : dotDash[at] + dashDot[at];
            if (pairs) good = false;
        }
        if (good) out.push_back(p);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string tape;
    cin >> tape;
    vector<int> out = echoGaps(tape);
    cout << out.size() << '\n';
    for (int x : out) cout << x << ' ';
    cout << '\n';
    return 0;
}
