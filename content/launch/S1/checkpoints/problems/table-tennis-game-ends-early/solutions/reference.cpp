#include <bits/stdc++.h>
using namespace std;

int main() {
    int k;
    string word;
    cin >> k >> word;
    int a = 0, b = 0;
    for (char ch : word) {
        if (ch == 'A') a++;
        else b++;
        if ((a >= k || b >= k) && (a - b >= 2 || b - a >= 2)) break;  // viz: rally
    }
    cout << a << ' ' << b << '\n';
    return 0;
}
