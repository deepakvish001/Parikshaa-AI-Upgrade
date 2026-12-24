#include <bits/stdc++.h>
using namespace std;

class StockRegister {
    vector<int> qty = vector<int>(100001, -1);
    int held = 0;
    vector<pair<int, int>> history;
    vector<size_t> marks;
    void write(int med, int value) {
        held += (value >= 0) - (qty[med] >= 0);
        qty[med] = value;
    }

public:
    void set(int med, int amount) {
        if (!marks.empty()) history.push_back({med, qty[med]});
        write(med, amount);  // viz: edit
    }
    void remove(int med) {
        if (!marks.empty()) history.push_back({med, qty[med]});
        write(med, -1);  // viz: strike
    }
    int get(int med) {
        return qty[med];  // viz: ask
    }
    int stocked() {
        return held;
    }
    void begin() {
        marks.push_back(history.size());  // viz: open
    }
    int rollback() {
        if (marks.empty()) return 0;
        size_t mark = marks.back();
        marks.pop_back();
        while (history.size() > mark) {
            auto [med, old] = history.back();
            history.pop_back();
            write(med, old);  // viz: undo
        }
        return 1;
    }
    int commit() {
        if (marks.empty()) return 0;
        marks.pop_back();
        if (marks.empty()) history.clear();
        return 1;  // viz: keep
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    StockRegister reg;
    while (q--) {
        string op;
        int med, amount;
        cin >> op;
        if (op == "set") {
            cin >> med >> amount;
            reg.set(med, amount);
        } else if (op == "remove") {
            cin >> med;
            reg.remove(med);
        } else if (op == "get") {
            cin >> med;
            cout << reg.get(med) << '\n';
        } else if (op == "stocked") {
            cout << reg.stocked() << '\n';
        } else if (op == "begin") {
            reg.begin();
        } else if (op == "rollback") {
            cout << reg.rollback() << '\n';
        } else {
            cout << reg.commit() << '\n';
        }
    }
    return 0;
}
