#include <bits/stdc++.h>
using namespace std;

template <typename T>
T bigger(const T& a, const T& b) {
    return a < b ? b : a;
}

// Bug: the numbers are read into int. Anything past 2147483647 cannot be read,
// cin stops, and every later chit prints garbage.
int main() {
    int t;
    cin >> t;
    while (t--) {
        string kind;
        cin >> kind;
        if (kind == "num") {
            int a, b;
            cin >> a >> b;
            cout << bigger(a, b) << "\n";
        } else {
            string a, b;
            cin >> a >> b;
            cout << bigger(a, b) << "\n";
        }
    }
    return 0;
}
