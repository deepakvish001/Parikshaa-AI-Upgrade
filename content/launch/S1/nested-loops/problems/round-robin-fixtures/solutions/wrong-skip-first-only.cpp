#include <iostream>
using namespace std;

int main() {
    int n, k;
    cin >> n >> k;
    int total = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            cout << i << " vs " << j << "\n";
            total++;
        }
    }
    cout << total << "\n";
    int left = 0;
    for (int i = 1; i <= n; i++) {
        for (int j = i + 1; j <= n; j++) {
            if (i == k) {                    // only skips matches where team k is the first team
                continue;
            }
            cout << i << " vs " << j << "\n";
            left++;
        }
    }
    cout << left << "\n";
    return 0;
}
