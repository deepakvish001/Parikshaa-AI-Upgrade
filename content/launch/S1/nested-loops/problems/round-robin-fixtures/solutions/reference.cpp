#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;                                   // viz: read
    int total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            cout << i << " vs " << j << "\n";       // viz: match
            total++;
        }
    }
    cout << total << "\n";                          // viz: total
    int left = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            if (i == k || j == k) {
                continue;
            }
            cout << i << " vs " << j << "\n";       // viz: kept
            left++;
        }
    }
    cout << left << "\n";                           // viz: left
    return 0;
}
