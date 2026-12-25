#include <bits/stdc++.h>
using namespace std;

class FineBook {
    int bits = 3, held = 0;
    vector<list<pair<int, int>>> buckets = vector<list<pair<int, int>>>(8);
    list<pair<int, int>>& chain(int code) {
        unsigned mixed = (unsigned)code * 2654435761u;
        return buckets[mixed >> (32 - bits)];
    }
    void grow() {
        vector<list<pair<int, int>>> old;
        old.swap(buckets);
        bits++;
        buckets.resize(1u << bits);
        for (auto& c : old)
            for (auto& p : c) chain(p.first).push_back(p);
    }

public:
    int put(int code, int fine) {
        code = abs(code);
        auto& c = chain(code);
        for (auto& p : c)
            if (p.first == code) {
                int old = p.second;
                p.second = fine;
                return old;  // viz: change
            }
        c.push_back({code, fine});  // viz: add
        held++;
        if (held * 4 > (int)buckets.size() * 3) grow();
        return -1;
    }
    int get(int code) {
        code = abs(code);
        int found = -1;
        for (auto& p : chain(code))
            if (p.first == code) found = p.second;
        return found;  // viz: look
    }
    int remove(int code) {
        code = abs(code);
        auto& c = chain(code);
        for (auto it = c.begin(); it != c.end(); ++it)
            if (it->first == code) {
                int old = it->second;
                c.erase(it);
                held--;
                return old;  // viz: drop
            }
        return -1;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    FineBook book;
    while (q--) {
        string op;
        int code, fine;
        cin >> op >> code;
        if (op == "put") {
            cin >> fine;
            cout << book.put(code, fine) << '\n';
        } else if (op == "get") {
            cout << book.get(code) << '\n';
        } else {
            cout << book.remove(code) << '\n';
        }
    }
    return 0;
}
