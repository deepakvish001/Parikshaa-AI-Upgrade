#include <bits/stdc++.h>
using namespace std;

// Wrong: uses one range 'A'..'z' for letters. The signs [ \ ] ^ _ and ` sit between
// 'Z' (90) and 'a' (97), so they pass the test and are counted as capital letters.
int main() {
    string s;
    getline(cin, s);
    if (!s.empty() && s.back() == '\r') s.pop_back();
    int upper = 0, lower = 0, digits = 0, other = 0;
    for (char c : s) {
        if (c >= 'A' && c <= 'z') {
            if (c >= 'a') lower++;
            else upper++;
        } else if (c >= '0' && c <= '9') {
            digits++;
        } else {
            other++;
        }
    }
    cout << upper << ' ' << lower << ' ' << digits << ' ' << other << '\n';
    return 0;
}
