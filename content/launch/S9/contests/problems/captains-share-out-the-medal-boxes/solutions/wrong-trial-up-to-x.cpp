#include <bits/stdc++.h>
using namespace std;

// a[i] is the number of medals of box i + 1. Return {box, medals left} or {0, 0}.
pair<int, int> winningMove(int n, const vector<int>& a) {
    const int M = 1000000;
    vector<int> low(M + 1, 0);
    for (int q = 2; q <= M; q++)
        if (!low[q])
            for (int m = q; m <= M; m += q)
                if (!low[m]) low[m] = q;
    int s = 0;
    for (int x : a) {
        while (x > 1) {
            int q = 2, e = 0;
            while (x % q != 0) q++;
            while (x % q == 0) x /= q, e++;
            s ^= e;  // viz: heap
        }
    }
    if (s == 0) return {0, 0};
    for (int i = 0; i < n; i++) {
        int x = a[i], rest = a[i], best = a[i];
        while (rest > 1) {
            int q = low[rest], e = 0, pw = 1;
            while (rest % q == 0) rest /= q, e++;
            if ((e ^ s) < e) {
                for (int k = 0; k < e - (e ^ s); k++) pw *= q;
                if (x / pw < best) best = x / pw;
            }
        }
        if (best < x) return {i + 1, best};  // viz: move
    }
    return {0, 0};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n);
    for (int& x : a) cin >> x;
    auto [box, medals] = winningMove(n, a);
    cout << box << ' ' << medals << '\n';
    return 0;
}
