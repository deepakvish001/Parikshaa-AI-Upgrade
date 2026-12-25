#include <bits/stdc++.h>
using namespace std;

long long countDigit(int p, int q, int d, long long k) {
    vector<int> first(q, -1);
    vector<int> pre(1, 0);
    int r = p % q;
    int i = 0;
    while (i < k && first[r] < 0) {
        first[r] = i;
        int digit = r * 10 / q;
        pre.push_back(pre[i] + (digit == d ? 1 : 0)); // viz: dig
        r = r * 10 % q;
        i++;
    }
    if (i == k) return pre[i];
    int start = first[r];
    long long full = (k - start) / (i - start);
    int rest = (int)((k - start) % (i - start));
    long long cycle = pre[i] - pre[start];
    return full * cycle + pre[start + rest];
}

int main() {
    int p, q, d;
    long long k;
    cin >> p >> q >> d >> k;
    cout << countDigit(p, q, d, k) << "\n";
}
