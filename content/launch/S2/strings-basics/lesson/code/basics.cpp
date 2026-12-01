#include <bits/stdc++.h>
using namespace std;

int main() {
    string s = "Parikshaa";
    cout << "length " << s.size() << '\n';
    cout << "first " << s[0] << ", last " << s[s.size() - 1] << '\n';
    s[0] = 'p';                     // a C++ string can be changed in place
    cout << s << '\n';
    return 0;
}
