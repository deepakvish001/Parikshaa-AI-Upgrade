#include <bits/stdc++.h>
using namespace std;

class StockRegister {

public:
    void set(int med, int amount) {
        (void)med;
        (void)amount;
    }
    void remove(int med) {
        (void)med;
    }
    int get(int med) {
        return -1;
    }
    int stocked() {
        return 0;
    }
    void begin() {
    }
    int rollback() {
        return 0;
    }
    int commit() {
        return 0;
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
