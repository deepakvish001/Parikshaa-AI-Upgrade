#include <bits/stdc++.h>
using namespace std;

// Reverse a in place: the last box comes first, the first box goes last.
// a is a reference (&) to main's vector: change it, return nothing.
void reverseShelf(vector<int>& a) {
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> a(n);
        for (int i = 0; i < n; i++) cin >> a[i];
        reverseShelf(a);
        for (int i = 0; i < n; i++) {
            if (i > 0) out += ' ';
            out += to_string(a[i]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
