#include <bits/stdc++.h>
using namespace std;

// Mistake: for a 50 it only knows 20 + 10 + 10 and 10 + 10 + 10 + 10. It forgets that
// 20 + 20 is also 40, so with 2 twenties and no tens it wrongly turns the customer away.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    int tens = 0, twenties = 0;
    for (int i = 0; i < n; i++) {
        int note;
        cin >> note;
        bool ok = true;
        if (note == 10) {
            tens++;
        } else if (note == 20) {
            if (tens >= 1) {
                tens--;
                twenties++;
            } else {
                ok = false;
            }
        } else {
            if (twenties >= 1 && tens >= 2) {
                twenties--;
                tens -= 2;
            } else if (tens >= 4) {
                tens -= 4;
            } else {
                ok = false;
            }
        }
        if (!ok) {
            cout << i + 1 << "\n";
            return 0;
        }
    }
    cout << "YES\n";
    return 0;
}
