#include <bits/stdc++.h>
using namespace std;

// Mistake: the loop runs i < n - 1, so the whole register (length n) is never checked.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    string s;
    cin >> n >> s;
    int bal = 0, count = 0;
    for (int i = 0; i < n - 1; i++) {
        if (s[i] == 'P') bal++;
        else if (s[i] == 'A') bal--;
        if (bal == 0) count++;
    }
    cout << count << "\n";
    return 0;
}
