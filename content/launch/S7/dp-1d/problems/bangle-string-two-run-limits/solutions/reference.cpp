#include <bits/stdc++.h>
using namespace std;

long long countSets(int n, int a, int b) {
    const long long mod = 1000000007;
    vector<long long> redSum(n + 2, 0), greenSum(n + 2, 0);
    redSum[1] = greenSum[1] = 1;
    long long red = 1, green = 1;
    for (int i = 1; i <= n; i++) {
        red = (greenSum[i] - greenSum[max(0, i - a)] + mod) % mod;
        green = (redSum[i] - redSum[max(0, i - b)] + mod) % mod;
        redSum[i + 1] = (redSum[i] + red) % mod;
        greenSum[i + 1] = (greenSum[i] + green) % mod;  // viz: len
    }
    return (red + green) % mod;
}

int main() {
    int n, a, b;
    cin >> n >> a >> b;
    cout << countSets(n, a, b) << '\n';
    return 0;
}
