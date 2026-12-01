#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> notes(n);
    for (auto& x : notes) cin >> x;
    int tens = 0, twenties = 0;  // a 50 is never useful as change
    for (int i = 0; i < n; i++) {
        int note = notes[i];
        bool ok;
        if (note == 10) {
            tens++;  // viz: ten
            continue;
        }
        if (note == 20) {
            ok = tens >= 1;  // the change of 10 must be a 10 note
            if (ok) {
                tens--;
                twenties++;  // viz: twenty
            }
        } else {
            // Change of 40 with the biggest notes first: 20 + 20, else 20 + 10 + 10, else 4 tens.
            int use20 = min(2, twenties);
            int need10 = (40 - 20 * use20) / 10;
            ok = tens >= need10;
            if (ok) {
                twenties -= use20;
                tens -= need10;  // viz: fifty
            }
        }
        if (!ok) {
            cout << i + 1 << "\n";  // viz: stuck
            return 0;
        }
    }
    cout << "YES\n";
    return 0;
}
