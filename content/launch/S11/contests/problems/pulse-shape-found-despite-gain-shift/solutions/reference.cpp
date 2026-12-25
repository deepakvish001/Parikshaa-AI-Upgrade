#include <bits/stdc++.h>
using namespace std;

void transform(vector<double>& re, vector<double>& im, const vector<double>& c, const vector<double>& sn) {
    int n = re.size();
    for (int i = 1, j = 0; i < n; i++) {
        int bit = n >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) {
            swap(re[i], re[j]);
            swap(im[i], im[j]);
        }
    }
    for (int half = 1; half < n; half *= 2) {
        int step = n / (2 * half);
        for (int start = 0; start < n; start += 2 * half)
            for (int i = 0; i < half; i++) {
                int u = start + i, v = u + half;
                double x = re[v] * c[i * step] - im[v] * sn[i * step];
                double y = re[v] * sn[i * step] + im[v] * c[i * step];
                re[v] = re[u] - x;
                im[v] = im[u] - y;
                re[u] += x;
                im[u] += y;
            }
    }
}

vector<long long> multiply(const vector<int>& a, const vector<int>& b) {
    int n = 1;
    while (n < (int)(a.size() + b.size())) n *= 2;
    vector<double> c(n / 2 + 1), sn(n / 2 + 1);
    for (int i = 0; i < n / 2; i++) {
        c[i] = cos(2 * acos(-1.0) * i / n);
        sn[i] = sin(2 * acos(-1.0) * i / n);
    }
    vector<double> ar(n), ai(n), br(n), bi(n);
    copy(a.begin(), a.end(), ar.begin());
    copy(b.begin(), b.end(), br.begin());
    transform(ar, ai, c, sn);
    transform(br, bi, c, sn);
    for (int i = 0; i < n; i++) {
        double x = ar[i] * br[i] - ai[i] * bi[i];
        double y = ar[i] * bi[i] + ai[i] * br[i];
        ar[i] = x;
        ai[i] = -y;
    }
    transform(ar, ai, c, sn);
    vector<long long> out(n);
    for (int i = 0; i < n; i++) out[i] = llround(ar[i] / n);
    return out;
}

// return the starts (counted from 1) at which the pulse appears
vector<int> findPulse(const vector<int>& s, const vector<int>& t) {
    int n = s.size(), m = t.size(), first = -1;
    vector<int> weight(m), reversed_pulse(t.rbegin(), t.rend()), square(n);
    long long known = 0, pulse_sum = 0, pulse_squares = 0;
    for (int i = 0; i < m; i++) {
        if (t[i] != 0) {
            weight[m - 1 - i] = 1;
            known++;
            if (first < 0) first = i;
        }
        pulse_sum += t[i];
        pulse_squares += (long long)t[i] * t[i];
    }
    for (int i = 0; i < n; i++) square[i] = s[i] * s[i];
    vector<long long> squares = multiply(weight, square);
    vector<long long> crossed = multiply(reversed_pulse, s);
    vector<long long> plain = multiply(weight, s);
    vector<int> starts;
    for (int d = 0; d + m <= n; d++) {
        long long c = s[d + first] - t[first];
        int k = m - 1 + d;
        long long total = squares[k] - 2 * crossed[k] - 2 * c * plain[k] + pulse_squares + 2 * c * pulse_sum + known * c * c;  // viz: check
        if (total == 0) starts.push_back(d + 1);
    }
    return starts;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> s(n), t(m);
    for (int& v : s) cin >> v;
    for (int& v : t) cin >> v;
    vector<int> starts = findPulse(s, t);
    cout << starts.size() << '\n';
    for (size_t i = 0; i < starts.size(); i++) cout << (i ? " " : "") << starts[i];
    if (!starts.empty()) cout << '\n';
    return 0;
}
