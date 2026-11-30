#include <bits/stdc++.h>
using namespace std;

// next_permutation rearranges the names into the NEXT order in lexicographic order and
// returns false after the LAST one (all names in falling order). So: sort first, to start
// at the very first order, and use do-while, so the sorted order itself is printed too.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<string> names(n);
    for (auto &s : names) cin >> s;
    sort(names.begin(), names.end());                                          // viz: sort
    string out;
    int count = 0;
    do {
        count++;
        for (int i = 0; i < n; i++) {
            if (i) out += ' ';
            out += names[i];
        }
        out += '\n';                                                           // viz: order
    } while (next_permutation(names.begin(), names.end()));
    out += to_string(count) + '\n';                                            // viz: count
    cout << out;
    return 0;
}
