#include <bits/stdc++.h>
using namespace std;

long long memo[31][31][31];
bool done[31][31][31];
int A, B, C, F;

long long value(long long x, int i, int j, int k) {
    if (x == 0) return 0;
    if (done[i][j][k]) return memo[i][j][k];
    long long trade = value(x / A, i + 1, j, k) + value(x / B, i, j + 1, k) + value(x / C, i, j, k + 1) - F;
    done[i][j][k] = true;
    memo[i][j][k] = max(x, trade);  // viz: coupon
    return memo[i][j][k];
}

long long bestCoupon(int n, int a, int b, int c, int f) {
    A = a, B = b, C = c, F = f;
    return value(n, 0, 0, 0);
}

int main() {
    int n, a, b, c, f;
    cin >> n >> a >> b >> c >> f;
    cout << bestCoupon(n, a, b, c, f) << '\n';
    return 0;
}
