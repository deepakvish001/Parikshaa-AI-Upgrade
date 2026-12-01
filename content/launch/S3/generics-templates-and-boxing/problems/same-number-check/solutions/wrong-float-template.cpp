#include <bits/stdc++.h>
using namespace std;

template <typename T>
bool same(const T& a, const T& b) {
    return a == b;
}

// Bug: the template is fine, the type is not. A float keeps only 24 bits of a number,
// so 16777217 is stored as 16777216 and two different values look equal.
int main() {
    int n;
    cin >> n;
    while (n--) {
        float a, b;
        cin >> a >> b;
        cout << (same(a, b) ? "YES" : "NO") << "\n";
    }
    return 0;
}
