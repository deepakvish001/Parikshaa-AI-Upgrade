#include <bits/stdc++.h>
using namespace std;

// Saving: book[name] = num inserts a new name or overwrites the old number, which is what an
// update needs. Looking up: find() only reads. book[name] on a missing name would INSERT it
// with an empty number, so lookups never use [].
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    unordered_map<string, string> book;
    book.reserve(2 * n);
    for (int i = 0; i < n; i++) {
        string name, num;
        cin >> name >> num;
        book[name] = num;                                                      // viz: save
    }
    string out;
    for (int j = 0; j < q; j++) {
        string name;
        cin >> name;
        auto it = book.find(name);
        if (it == book.end()) {
            out += "NOT FOUND\n";                                              // viz: missing
        } else {
            out += it->second + '\n';                                          // viz: found
        }
    }
    cout << out;
    return 0;
}
