#include <bits/stdc++.h>
using namespace std;

// Return the row as a string, or "-1".
string pawnRow(int n, int k) {
    if (k == n) return string(n / 2, '0') + string(n / 2, '1');
    if (k < 8) return "-1";
    if (k == 9 && n % 6 == 0) return n <= 18 ? string("001011100101110010").substr(0, n) : "-1";
    string row, block = "001011", back;
    if (k == 8) {
        block = "011001";
    } else if (k == 9) {
        back = "1";
    } else if (k == 10 && n % 6 == 4) {
        block = "010110";
        back = "10";
    } else {
        const int extra[6] = {0, 1, 2, 1, 2, 1};
        int moreOnes = extra[(n - k + 6) % 6];
        int p = (k - 6 - moreOnes) / 2;
        row = string(p, '0') + string(p + moreOnes, '1');
    }
    int length = n - (int)row.size() - (int)back.size();
    for (int i = 0; i < length; i++) row += block[i % 6];
    return row + back;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        cout << pawnRow(n, k) << '\n';  // viz: order
    }
    return 0;
}
