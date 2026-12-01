#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    // bal = (P so far) - (A so far). A leave day L changes nothing.
    int bal = 0;
    int count = 0;
    for (int i = 0; i < n; i++) {
        char ch = s[i];
        if (ch == 'P') bal++;
        else if (ch == 'A') bal--;
        int day = i + 1;  // viz: step
        if (bal == 0) {  // days 1..day have as many P as A
            count++;  // viz: match
        }
    }
    cout << count << "\n";
    return 0;
}
