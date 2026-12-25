#include <bits/stdc++.h>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    bool first = a == 6;  // viz: x
    bool second = b == 6;  // viz: y
    bool one_six = first != second;  // viz: z
    if (one_six || a + b == 7) cout << "STAR\n";  // viz: w
    else cout << "NO\n";
    return 0;
}
