#include <bits/stdc++.h>
using namespace std;

int almostSame(const string& a, const string& b, int k) {
    int n = a.size(), m = b.size(), best = 0;
    for (int shift = -(n - 1); shift < m; shift++) {
        int i = shift < 0 ? -shift : 0, j = shift > 0 ? shift : 0;
        int len = std::min(n - i, m - j);
        int odd = 0, left = 0;
        for (int right = 0; right < len; right++) {
            if (a[i + right] != b[j + right]) odd++;
            while (odd > k) {
                if (a[i + left] != b[j + left]) odd--;
                left++;
            }
            if (right - left + 1 > best) {
                best = right - left + 1;  // viz: longer
            }
        }
    }
    return best;
}

int main() {
    int k;
    string a, b;
    cin >> k >> a >> b;
    cout << almostSame(a, b, k) << '\n';
    return 0;
}
