#include <bits/stdc++.h>
using namespace std;

class BoardSlips {
    int capacity;
    list<pair<int, int>> slips;  // newest at the front
    unordered_map<int, list<pair<int, int>>::iterator> where;

public:
    BoardSlips(int capacity) : capacity(capacity) {}
    int lookUp(int book) {
        auto it = where.find(book);
        if (it == where.end()) return -1;
        slips.splice(slips.begin(), slips, it->second);  // viz: look
        return it->second->second;
    }
    void write(int book, int shelf) {
        auto it = where.find(book);
        if (it != where.end()) {
            slips.splice(slips.begin(), slips, it->second);
            it->second->second = shelf;
            return;
        }
        if ((int)slips.size() == capacity) {
            where.erase(slips.back().first);
            slips.pop_back();
        }
        slips.push_front({book, shelf});
        where[book] = slips.begin();  // viz: write
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int capacity, q;
    cin >> capacity >> q;
    BoardSlips board(capacity);
    while (q--) {
        char op;
        int book, shelf;
        cin >> op >> book;
        if (op == 'L') cout << board.lookUp(book) << '\n';
        else {
            cin >> shelf;
            board.write(book, shelf);
        }
    }
    return 0;
}
