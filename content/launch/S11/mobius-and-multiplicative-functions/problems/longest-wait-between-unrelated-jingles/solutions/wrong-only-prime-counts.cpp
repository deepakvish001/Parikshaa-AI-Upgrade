#include <bits/stdc++.h>
using namespace std;

int longestWait(const vector<int>& beats) {
    int top = *max_element(beats.begin(), beats.end()) + 1;
    vector<int> mu(top, 0), count_(top, 0);
    vector<vector<int>> divisors(top);
    mu[1] = 1;
    for (int d = 1; d < top; d++) {
        for (int x = 2 * d; x < top; x += d) mu[x] -= mu[d];
        if (mu[d])
            for (int x = d; x < top; x += d) divisors[x].push_back(d);
    }
    int n = beats.size();
    for (int i = 1; i < n; i++)
        for (int d : divisors[beats[i]]) count_[d]++;
    auto drop = [&](int position) {
        for (int d : divisors[beats[position]]) count_[d]--;
    };
    auto coprimes = [&](int x) {
        int total = 0;
        for (int d : divisors[x]) {
            bool prime = d > 1;
            for (int q = 2; q * q <= d; q++)
                if (d % q == 0) prime = false;
            if (d == 1 || prime) total += mu[d] * count_[d];
        }
        return total;
    };
    int best = 0;
    for (int i = 0; i < n; i++) {
        while (i + best + 1 < n && coprimes(beats[i]) > 0) {
            drop(i + best + 1);  // viz: grow
            best++;
        }
        if (i + best + 1 < n) drop(i + best + 1);  // viz: slide
    }
    return best ? best : -1;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> beats(n);
    for (int& x : beats) cin >> x;
    cout << longestWait(beats) << '\n';
    return 0;
}
