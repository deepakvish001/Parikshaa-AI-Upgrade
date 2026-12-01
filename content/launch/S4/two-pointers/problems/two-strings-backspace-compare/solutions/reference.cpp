#include <bits/stdc++.h>
using namespace std;

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;   // Ravi's keys, Meena's keys
        cin >> a >> b;
        int i = (int)a.size() - 1, j = (int)b.size() - 1;   // walk both logs from the back
        bool equal = true;
        while (true) {
            // move i left to the last letter of a that survives: skipA counts '#' still to apply
            int skipA = 0;
            while (i >= 0) {
                if (a[i] == '#') skipA++;
                else if (skipA > 0) skipA--;
                else break;
                i--;
            }
            int skipB = 0;
            while (j >= 0) {
                if (b[j] == '#') skipB++;
                else if (skipB > 0) skipB--;
                else break;
                j--;
            }
            if (i < 0 || j < 0) {
                equal = (i < 0 && j < 0);   // viz: end
                break;
            }
            if (a[i] != b[j]) {
                equal = false;   // viz: differ
                break;
            }
            i--;   // viz: match
            j--;
        }
        out += equal ? "YES\n" : "NO\n";
    }
    cout << out;
    return 0;
}
