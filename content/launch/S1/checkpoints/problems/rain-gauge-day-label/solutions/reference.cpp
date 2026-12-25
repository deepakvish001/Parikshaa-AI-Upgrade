#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    int total = a + b;  // viz: add
    bool dry = total == 0;  // viz: none
    bool light = total <= 10;  // viz: ten
    bool good = total <= 50;  // viz: fifty
    if (dry) cout << "DRY\n";
    else if (light) cout << "LIGHT\n";
    else if (good) cout << "GOOD\n";
    else cout << "HEAVY\n";
    return 0;
}
