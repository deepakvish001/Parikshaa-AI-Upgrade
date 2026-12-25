#include <bits/stdc++.h>
using namespace std;

int capsPresses(const string& word) {
    int on = 0, presses = 0;
    for (char c : word) {
        int need = (c >= 'A' && c <= 'Z') ? 1 : 0;  // viz: letter
        if (need != on) {
            presses++;
            on = need;
        }
    }
    return presses;
}

int main() {
    string word;
    cin >> word;
    cout << capsPresses(word) << '\n';
    return 0;
}
