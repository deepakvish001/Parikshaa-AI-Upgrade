#include <iostream>
using namespace std;

int main() {
    long long a, k;
    cin >> a >> k;
    if (a % k == 0) {
        cout << "NO" << "\n";      // the two words are in the wrong branches
    } else {
        cout << "YES" << "\n";
    }
    return 0;
}
