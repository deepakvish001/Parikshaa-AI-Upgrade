#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    for (int i = 1; i <= n; i++) {
        for (int j = i; j <= n; j++) {     // j from i: a player is paired with himself
            cout << i << " " << j << "\n";
        }
    }
    return 0;
}
