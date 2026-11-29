#include <iostream>
using namespace std;

int main() {
    int t;
    cin >> t;
    for (int tc = 1; tc <= t; tc++) {
        int n;
        cin >> n;
        // forgets the empty line between 2 triangles: they run into each other
        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= i; j++) {
                cout << '*';
            }
            cout << "\n";
        }
    }
    return 0;
}
