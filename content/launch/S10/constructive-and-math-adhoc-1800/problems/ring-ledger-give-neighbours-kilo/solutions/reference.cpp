#include <bits/stdc++.h>
using namespace std;

long long fewestMoves(int n, const vector<long long>& a, const vector<long long>& b) {
    vector<long long> steps(n);
    long long run = 0, total = 0;
    for (int i = 0; i < n; i++) {
        run += b[i] - a[i];
        steps[i] = run;
        total += run;
    }
    if (run != 0 || total % n != 0) return -1;
    long long first = -(total / n), x = 0, sum = 0, low = 0;
    for (int i = 0; i < n; i++) {
        sum += x;  // viz: pick
        low = min(low, x);
        x += first + steps[i];
    }
    return sum - n * low;
}

int main() {
    int n;
    cin >> n;
    vector<long long> a(n), b(n);
    for (auto& v : a) cin >> v;
    for (auto& v : b) cin >> v;
    cout << fewestMoves(n, a, b) << '\n';
    return 0;
}
