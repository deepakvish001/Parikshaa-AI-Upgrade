#include <bits/stdc++.h>
using namespace std;

int cheapestBoard(int K, const string& a, const string& b) {
    int n = a.size(), m = b.size(), total = abs(n - m) * K;
    for (int i = 0; i < min(n, m); i++) {
        int d = abs(a[i] - b[i]);
        total += min(min(d, 26 - d), 2 * K);
    }
    return total;
}

int main() {
    int K;
    string a, b;
    cin >> K >> a >> b;
    cout << cheapestBoard(K, a, b) << '\n';
    return 0;
}
