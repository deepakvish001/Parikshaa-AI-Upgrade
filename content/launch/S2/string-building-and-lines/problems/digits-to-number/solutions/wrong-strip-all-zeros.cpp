#include <bits/stdc++.h>
using namespace std;

// Wrong: cuts off every leading '0' by hand. For a reading of only zeros ("000") nothing is
// left, so it prints an empty number before the space instead of "0".
string cleanAndDouble(const string& s) {
    int i = 0;
    while (i < (int)s.size() && s[i] == '0') i++;
    string clean = s.substr(i);
    long long doubled = stoll(s) * 2;
    return clean + " " + to_string(doubled);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        string s;
        cin >> s;
        cout << cleanAndDouble(s) << '\n';
    }
    return 0;
}
