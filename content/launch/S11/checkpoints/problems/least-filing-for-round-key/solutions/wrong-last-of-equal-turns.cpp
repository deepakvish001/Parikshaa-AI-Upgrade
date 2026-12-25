#include <bits/stdc++.h>
using namespace std;

typedef complex<double> cd;

void transform(vector<cd>& x, const vector<cd>& root) {
    int size = x.size();
    for (int i = 1, j = 0; i < size; i++) {
        int bit = size >> 1;
        for (; j & bit; bit >>= 1) j ^= bit;
        j |= bit;
        if (i < j) swap(x[i], x[j]);
    }
    for (int half = 1; half < size; half *= 2)
        for (int s = 0; s < size; s += 2 * half)
            for (int k = 0; k < half; k++) {
                cd w = root[half + k], v = x[s + half + k];
                cd t(v.real() * w.real() - v.imag() * w.imag(), v.real() * w.imag() + v.imag() * w.real());
                x[s + half + k] = x[s + k] - t;
                x[s + k] += t;
            }
}

// a[j] is the height of tooth j, b[i] the limit of hole i. Return {least work, smallest turn, number of turns}.
array<long long, 3> bestTurn(int n, const vector<int>& a, const vector<int>& b) {
    int size = 1;
    while (size < 2 * n) size *= 2;
    vector<cd> root(size), sum(size);
    for (int half = 1; half < size; half *= 2)
        for (int k = 0; k < half; k++) root[half + k] = polar(1.0, acos(-1.0) * k / half);
    for (int v = 1; v <= 8; v++) {
        vector<cd> x(size);
        for (int i = 0; i < n; i++) x[i] = cd(a[i] >= v, b[n - 1 - i] < v);
        transform(x, root);
        for (int k = 0; k < size; k++) {
            cd p = x[k], q = conj(x[(size - k) & (size - 1)]);
            sum[k] += (p * p - q * q) * cd(0, -0.25);  // viz: level
        }
    }
    for (auto& z : sum) z = conj(z);
    transform(sum, root);
    long long best = LLONG_MAX, first = 0, times = 0;
    for (int r = 0; r < n; r++) {
        double value = sum[n - 1 + r].real() + (r ? sum[r - 1].real() : 0.0);
        long long work = llround(value / size);  // viz: fold
        if (work < best) {
            best = work;
            first = r;
            times = 1;
        } else if (work == best) {
            first = r;
            times++;
        }
    }
    return {best, first, times};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), b(n);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    auto answer = bestTurn(n, a, b);
    cout << answer[0] << ' ' << answer[1] << ' ' << answer[2] << '\n';
    return 0;
}
