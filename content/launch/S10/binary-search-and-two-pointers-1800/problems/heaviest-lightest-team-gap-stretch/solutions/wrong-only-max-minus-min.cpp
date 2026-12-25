#include <bits/stdc++.h>
using namespace std;

const int SIZE = 1 << 17;
int number[SIZE + 1];
long long total[SIZE + 1];

void change(int v, int sign) {
    for (int i = v; i <= SIZE; i += i & -i) {
        number[i] += sign;
        total[i] += (long long)sign * v;
    }
}

long long smallest(int c) {
    int at = 0;
    long long got = 0;
    for (int step = SIZE; step; step >>= 1) {
        int nxt = at + step;
        if (nxt <= SIZE && number[nxt] < c) {
            at = nxt;
            c -= number[nxt];
            got += total[nxt];
        }
    }
    return got + (long long)c * (at + 1);
}

int longestFair(int n, int t, long long d, const vector<int>& w) {
    int left = 0, best = 0;
    long long inside = 0;
    for (int right = 0; right < n; right++) {
        change(w[right], 1);
        inside += w[right];
        int length = right - left + 1;
        while (length > t) {
            long long gap = (inside - smallest(length - 1)) - smallest(1);
            if (gap <= d) break;
            change(w[left], -1);
            inside -= w[left];
            left++;
            length--;
        }
        if (length >= t && length > best) best = length;
        length = right - left + 1;  // viz: keep
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, t;
    long long d;
    cin >> n >> t >> d;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << longestFair(n, t, d, w) << '\n';
    return 0;
}
