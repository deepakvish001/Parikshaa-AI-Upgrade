#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int i = 1;
    while (i <= n) {
        if (i % 3 == 0) {
            continue;         // jumps over i++ below: i stays 3 and the loop never ends
        }
        if (i > 1) cout << ' ';
        cout << i;
        i++;
    }
    cout << "\n";
    return 0;
}
