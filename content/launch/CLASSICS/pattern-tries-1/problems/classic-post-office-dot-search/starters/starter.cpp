#include <bits/stdc++.h>
using namespace std;

class NameBook {
public:
    NameBook() {
    }

    void add(const string& word) {
        // TODO: your code here
    }

    bool has(const string& pattern) {
        // TODO: your code here
        return false;
    }

private:
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    NameBook book;
    while (q--) {
        string op, text;
        cin >> op >> text;
        if (op == "add") book.add(text);
        else cout << (book.has(text) ? "yes" : "no") << '\n';
    }
    return 0;
}
