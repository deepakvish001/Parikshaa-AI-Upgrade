#include <bits/stdc++.h>
using namespace std;

long long cheapStretches(int n, long long e, const vector<int>& w) {
    const int size = 100000;
    vector<int> number(size + 1, 0);
    vector<long long> total(size + 1, 0);
    long long effort = 0, good = 0;
    for (int left = 0; left < n; left++) {
        fill(number.begin(), number.end(), 0);
        effort = 0;
        for (int right = left; right < n; right++) {
            int v = w[right], seen = 0;
            for (int i = v; i; i &= i - 1) seen += number[i];
            effort += (long long)v * (right - left - seen);
            if (effort > e) break;
            for (int i = v; i <= size; i += i & -i) number[i]++;
            good++;
        }
    }
    for (int left = 0, right = n; right < n; right++) {
        int v = w[right], lighterOrSame = 0;
        for (int i = v; i; i &= i - 1) lighterOrSame += number[i];
        effort += (long long)v * (right - left - lighterOrSame);
        for (int i = v; i <= size; i += i & -i) { number[i]++; total[i] += v; }
        while (effort > e) {
            int u = w[left];
            for (int i = u; i <= size; i += i & -i) { number[i]--; total[i] -= u; }
            for (int i = u - 1; i; i &= i - 1) effort -= total[i];
            left++;
        }
        good += right - left + 1;  // viz: add
    }
    return good;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long e;
    cin >> n >> e;
    vector<int> w(n);
    for (int& x : w) cin >> x;
    cout << cheapStretches(n, e, w) << '\n';
    return 0;
}
