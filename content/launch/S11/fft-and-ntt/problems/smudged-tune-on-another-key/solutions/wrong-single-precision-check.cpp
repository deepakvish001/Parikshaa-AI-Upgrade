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

// 0 is a smudged note. Return the starts (from 1) where the tune fits after adding one number.
vector<int> tuneStarts(const vector<int>& song, const vector<int>& tune) {
    int n = song.size(), m = tune.size();
    vector<int> inSong(n), inTune(m), flipped(tune.rbegin(), tune.rend()), songSq(n), tuneSq(m);
    for (int i = 0; i < n; i++) {
        inSong[i] = song[i] > 0;
        songSq[i] = song[i] * song[i];
    }
    for (int i = 0; i < m; i++) {
        inTune[i] = flipped[i] > 0;
        tuneSq[i] = flipped[i] * flipped[i];
    }
    vector<int> both = multiply(inSong, inTune), songSum = multiply(song, inTune), tuneSum = multiply(inSong, flipped);
    vector<int> sq1 = multiply(songSq, inTune), sq2 = multiply(inSong, tuneSq), cross = multiply(song, flipped);
    vector<int> out;
    for (int s = 0; s <= n - m; s++) {
        int at = m - 1 + s;
        long long k = both[at];
        long long total = songSum[at] - tuneSum[at];
        long long squares = (long long)sq1[at] - 2LL * cross[at] + sq2[at];
        if ((float)k * (float)squares == (float)total * (float)total) out.push_back(s + 1);  // viz: check
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> song(n), tune(m);
    for (int& x : song) cin >> x;
    for (int& x : tune) cin >> x;
    vector<int> out = tuneStarts(song, tune);
    cout << out.size() << '\n';
    for (int x : out) cout << x << ' ';
    if (!out.empty()) cout << '\n';
    return 0;
}
