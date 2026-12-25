#include <bits/stdc++.h>
using namespace std;

class CallLog {

public:
    CallLog(int room) {
    }
    void add(int number) {
        (void)number;
    }
    int at(int i) {
        return -1;
    }
    int drop() {
        return -1;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    CallLog log(k);
    while (q--) {
        string op;
        int x;
        cin >> op;
        if (op == "add") {
            cin >> x;
            log.add(x);
        } else if (op == "at") {
            cin >> x;
            cout << log.at(x) << '\n';
        } else {
            cout << log.drop() << '\n';
        }
    }
    return 0;
}
