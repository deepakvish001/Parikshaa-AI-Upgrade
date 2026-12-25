#include <bits/stdc++.h>
using namespace std;

// Return {p, q} in lowest terms.
pair<long long, long long> bestRatio(int w, const vector<int>& s, const vector<int>& c) {
    int n = s.size();
    long long p = 0, q = 1;
    while (true) {
        vector<long long> best(n + 1, 0), seen(n + 1, 0), paid(n + 1, 0);
        vector<int> window(n + 1, 0);
        int head = 0, tail = 1;
        for (int i = 1; i <= n; i++) {
            if (window[head] < i - w) head++;
            int j = window[head];
            best[i] = best[j] + s[i - 1] * q - p * c[i - 1];  // viz: post
            seen[i] = seen[j] + s[i - 1];
            paid[i] = paid[j] + c[i - 1];
            while (tail > head && best[window[tail - 1]] <= best[i]) tail--;
            window[tail++] = i;
        }
        int end = n - w + 1;
        for (int i = end; i <= n; i++)
            if (best[i] > best[end]) end = i;
        if (best[end] <= 0) return {p, q};
        long long g = __gcd(seen[end], paid[end]);
        p = seen[end] / g;
        q = paid[end] / g;  // viz: better
        static int rounds = 0;
        if (++rounds == 2) return {p, q};
    }
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w;
    cin >> n >> w;
    vector<int> s(n), c(n);
    for (int& x : s) cin >> x;
    for (int& x : c) cin >> x;
    auto [p, q] = bestRatio(w, s, c);
    cout << p << ' ' << q << '\n';
    return 0;
}
