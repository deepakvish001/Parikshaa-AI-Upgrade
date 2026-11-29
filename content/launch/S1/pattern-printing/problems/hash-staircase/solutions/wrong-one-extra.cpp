#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = 1; j <= i + 1; j++) {    // i + 1 instead of i: every row has one sign too many
            cout << '#';
        }
        cout << "\n";
    }
    return 0;
}
