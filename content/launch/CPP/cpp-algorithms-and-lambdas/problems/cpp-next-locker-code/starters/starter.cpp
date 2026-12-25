#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

string pressButton(string code, long long k, long long& wraps) {
    // TODO: your code here
    wraps = 0;
    return code;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string code;
        long long k, wraps = 0;
        cin >> code >> k;
        string shown = pressButton(code, k, wraps);
        cout << shown << ' ' << wraps << '\n';
    }
    return 0;
}
