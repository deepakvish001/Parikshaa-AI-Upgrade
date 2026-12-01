#include <bits/stdc++.h>
using namespace std;

// Bug: reads the number with book[name] BEFORE checking. On a missing name, [] inserts it
// with an empty number, so count(name) is now 1 and the program prints an empty line
// instead of NOT FOUND.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    unordered_map<string, string> book;
    for (int i = 0; i < n; i++) {
        string name, num;
        cin >> name >> num;
        book[name] = num;
    }
    string out;
    for (int j = 0; j < q; j++) {
        string name;
        cin >> name;
        string num = book[name];
        if (book.count(name)) out += num + '\n';
        else out += "NOT FOUND\n";
    }
    cout << out;
    return 0;
}
