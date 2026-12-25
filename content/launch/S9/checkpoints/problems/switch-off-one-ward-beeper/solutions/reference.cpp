#include <bits/stdc++.h>
using namespace std;

// a[0..n-1] are the beep intervals. Return {machine number from 1, L / L'}.
pair<int, long long> bestSwitch(int n, const vector<int>& a) {
    const int top = 1000001;
    vector<int> spf(top, 0), first(top, 0), second(top, 0);
    for (int i = 2; i < top; i++)
        if (!spf[i])
            for (int j = i; j < top; j += i)
                if (!spf[j]) spf[j] = i;
    for (int x : a) {
        while (x > 1) {
            int p = spf[x], e = 0;
            while (x % p == 0) x /= p, e++;
            if (e > first[p]) {
                second[p] = first[p];
                first[p] = e;
            } else if (e > second[p]) {
                second[p] = e;
            }
        }
    }
    int machine = 1;
    long long best = 1;
    for (int i = 0; i < n; i++) {
        long long value = 1;
        for (int x = a[i]; x > 1;) {
            int p = spf[x], e = 0;
            while (x % p == 0) x /= p, e++;
            if (e == first[p])
                for (int t = second[p]; t < e; t++) value *= p;
        }
        if (value > best) {  // viz: judge
            machine = i + 1;
            best = value;
        }
    }
    return {machine, best};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [machine, value] = bestSwitch(n, a);
    cout << machine << ' ' << value << '\n';
    return 0;
}
