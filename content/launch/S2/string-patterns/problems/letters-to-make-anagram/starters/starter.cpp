#include <bits/stdc++.h>
using namespace std;

// Return the fewest letters to delete in total (some from a, some from b) so that what is
// left of a and what is left of b are anagrams of each other.
int lettersToDelete(const string& a, const string& b) {
    // TODO: your code here
    return 0;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        string a, b;
        cin >> a >> b;
        out += to_string(lettersToDelete(a, b));
        out += '\n';
    }
    cout << out;
    return 0;
}
