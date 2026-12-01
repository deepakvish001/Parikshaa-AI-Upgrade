#include <bits/stdc++.h>
using namespace std;

// Return a[0] b[0] a[1] b[1] ... as long as both words have a letter at that index,
// then add the rest of the longer word. Example: zigzagMerge("riya", "aman") is "raimyaan".
// Build the answer with += (never r = r + c, which copies the whole string each time).
string zigzagMerge(const string& a, const string& b) {
    // TODO: your code here
    return "";
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string a, b, out;
    while (t--) {
        cin >> a >> b;
        out += zigzagMerge(a, b);
        out += '\n';
    }
    cout << out;
    return 0;
}
