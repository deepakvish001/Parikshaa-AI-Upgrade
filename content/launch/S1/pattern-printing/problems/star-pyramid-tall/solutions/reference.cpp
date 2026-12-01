#include <iostream>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;                                 // viz: read-n
    for (int i = 1; i <= n; i++) {
        int spaces = n - i;
        int stars = 2 * i - 1;                // viz: counts
        for (int s = 1; s <= spaces; s++) {
            cout << ' ';
        }
        for (int t = 1; t <= stars; t++) {
            cout << '*';
        }
        cout << "\n";                         // viz: row
    }
    return 0;
}
