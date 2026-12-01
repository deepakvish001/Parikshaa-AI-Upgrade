#include <bits/stdc++.h>
using namespace std;

// Wrong: decides by the first letter only, so car and cart, or Kiran and Kavya, print EQUAL.
string firstInOrder(const string& a, const string& b) {
    if (a[0] < b[0]) return a;
    if (a[0] > b[0]) return b;
    return "EQUAL";
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string a, b;
        cin >> a >> b;
        cout << firstInOrder(a, b) << '\n';
    }
    return 0;
}
