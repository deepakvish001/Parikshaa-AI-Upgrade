#include <bits/stdc++.h>
using namespace std;

// Return the sugar percent after n days.
double sweetness(int v, int b, int x0, int c1, int c2, long long n) {
    double p = (double)b / v;
    double q = (double)(v - b) / v;
    double steady = (q * c1 + c2) / (1 + q);
    double x = steady + (x0 - steady) * pow(q, (double)(2 * (n / 2)));  // viz: pairs
    if (n % 2 == 1) {
        x = q * x + p * c1;  // viz: odd
    }
    return x;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        int v, b, x0, c1, c2;
        long long n;
        cin >> v >> b >> x0 >> c1 >> c2 >> n;
        printf("%.6f\n", sweetness(v, b, x0, c1, c2, n));
    }
    return 0;
}
