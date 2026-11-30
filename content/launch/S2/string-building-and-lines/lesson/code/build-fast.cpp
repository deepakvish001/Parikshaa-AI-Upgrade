#include <bits/stdc++.h>
using namespace std;

int main() {
    string s = "";
    for (int i = 0; i <= 9; i++) {
        if (i > 0) s += ',';            // += adds at the end, no full copy
        s += to_string(i);
    }
    cout << s << '\n';
    cout << "length " << s.size() << '\n';

    string big = "";
    for (int i = 0; i < 100000; i++) big += 'x';   // fast: about 10^5 steps
    cout << "big length " << big.size() << '\n';
    return 0;
}
