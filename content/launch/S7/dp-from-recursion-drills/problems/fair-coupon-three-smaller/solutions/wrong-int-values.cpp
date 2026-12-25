#include <bits/stdc++.h>
using namespace std;

int memo[31][31][31];
bool done[31][31][31];
int A, B, C, F;

int value(int x, int i, int j, int k) {
    if (x == 0) return 0;
    if (done[i][j][k]) return memo[i][j][k];
    int trade = value(x / A, i + 1, j, k) + value(x / B, i, j + 1, k) + value(x / C, i, j, k + 1) - F;
    done[i][j][k] = true;
    memo[i][j][k] = max(x, trade);  // 32-bit money
    return memo[i][j][k];
}

int bestCoupon(int n, int a, int b, int c, int f) {
    A = a, B = b, C = c, F = f;
    return value(n, 0, 0, 0);
}

int main() {
    int n, a, b, c, f;
    cin >> n >> a >> b >> c >> f;
    cout << bestCoupon(n, a, b, c, f) << '\n';
    return 0;
}
