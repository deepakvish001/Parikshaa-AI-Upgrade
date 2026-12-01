#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // Correct but far too slow: really run bubble sort and count every swap.
    // With 10^5 ones before 10^5 zeros that is 10^10 swaps.
    long long swaps = 0;
    bool moved = true;
    for (int pass = 0; moved; pass++) {
        moved = false;
        for (int i = 0; i + 1 < n - pass; i++) {
            if (s[i] == '1' && s[i + 1] == '0') {
                swap(s[i], s[i + 1]);
                swaps++;
                moved = true;
            }
        }
    }
    cout << swaps << "\n";
    return 0;
}
