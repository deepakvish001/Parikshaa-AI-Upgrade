#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            cout << j;
            if (j < n) cout << " ";
        }
        cout << "\n";
    }
    // forgot the empty line between the 2 charts: chart 2 starts right below chart 1
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= n; j++) {
            cout << i;
            if (j < n) cout << " ";
        }
        cout << "\n";
    }
    return 0;
}
