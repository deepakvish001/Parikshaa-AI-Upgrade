#include <bits/stdc++.h>
using namespace std;

class NameBook {
public:
    NameBook() {
        addNode();
    }

    void add(const string& word) {
        int node = 0;
        for (char ch : word) {
            int c = ch - 'a';
            if (!child[node][c]) {
                int made = addNode();
                child[node][c] = made;
            }
            node = child[node][c];
        }
        isEnd[node] = 1;
    }

    bool has(const string& pattern) {
        return walk(0, pattern, 0);
    }

private:
    vector<array<int, 26>> child;
    vector<char> isEnd;

    int addNode() {
        array<int, 26> empty{};
        child.push_back(empty);
        isEnd.push_back(0);
        return child.size() - 1;
    }

    bool walk(int node, const string& pattern, size_t i) {
        if (i == pattern.size()) return isEnd[node];
        if (pattern[i] != '.') {
            int next = child[node][pattern[i] - 'a'];
            return next && walk(next, pattern, i + 1);  // viz: letter
        }
        for (int c = 0; c < 26; c++)
            if (child[node][c] && walk(child[node][c], pattern, i + 1)) return true;
        return false;
    }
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
