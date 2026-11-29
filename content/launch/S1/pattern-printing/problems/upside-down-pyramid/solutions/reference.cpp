#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        int spaces = i - 1;
        int stars = 2 * (n - i) + 1;          // viz: counts
        for (int s = 0; s < spaces; s++) {
            cout << ' ';
        }
        for (int s = 0; s < stars; s++) {
            cout << '*';
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
