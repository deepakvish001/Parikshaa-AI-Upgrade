#include <bits/stdc++.h>
using namespace std;

// Wrong: counts the middle from 1 instead of 0, so every answer starts one box too far right
// (for "mango" it gives "g", for "rail" it gives "il").
string middlePart(const string& s) {
    int n = (int)s.size();
    if (n % 2 == 1) return s.substr(n / 2 + 1, 1);
    return s.substr(n / 2, 2);
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << middlePart(s) << '\n';
    }
    return 0;
}
