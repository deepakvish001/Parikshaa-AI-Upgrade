#include <bits/stdc++.h>
using namespace std;

// Return how many x in 1..n use the same ink as k * x.
long long countSameInk(long long n, int k, const vector<int>& w) {
    string s = to_string(n);
    reverse(s.begin(), s.end());
    int size = s.size();
    const int shift = 200, width = 401;
    vector<long long> states(k * 2 * width, 0), following;
    states[shift] = 1;
    long long total = 0;
    for (int i = 0; i < size; i++) {
        int a = s[i] - '0';
        following.assign(k * 2 * width, 0);
        for (int carry = 0; carry < k; carry++) {
            for (int over = 0; over < 2; over++) {
                const long long* table = &states[(carry * 2 + over) * width];
                for (int d = 0; d < 10; d++) {
                    int value = k * d + carry;
                    int delta = w[value % 10] - w[d];
                    int up = value / 10;
                    int greater = d == a ? over : (d > a ? 1 : 0);
                    if (d > 0 && (i + 1 < size || !greater)) {
                        int extra = delta;
                        for (int rest = up; rest; rest /= 10) extra += w[rest % 10];
                        if (abs(extra) <= shift) total += table[shift - extra];  // viz: hit
                    }
                    if (i + 1 < size) {
                        long long* target = &following[(up * 2 + greater) * width];
                        for (int x = 0; x < width; x++)
                            if (table[x]) target[x + delta] += table[x];
                    }
                }
            }
        }
        states.swap(following);
    }
    return total;
}

int main() {
    long long n;
    int k;
    cin >> n >> k;
    vector<int> w(10);
    for (int& v : w) cin >> v;
    cout << countSameInk(n, k, w) << '\n';
    return 0;
}
