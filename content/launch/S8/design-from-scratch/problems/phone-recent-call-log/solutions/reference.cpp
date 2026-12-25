#include <bits/stdc++.h>
using namespace std;

class CallLog {
    int k, start = 0, held = 0;
    vector<int> items;

public:
    CallLog(int room) {
        k = room;
        items.assign(room, 0);
    }
    void add(int number) {
        int place = (start + held) % k;
        items[place] = number;  // viz: save
        if (held < k) held++;
        else start = (start + 1) % k;
    }
    int at(int i) {
        if (i > held) return -1;  // viz: none
        int place = (start + held - i) % k;
        return items[place];  // viz: read
    }
    int drop() {
        if (held == 0) return -1;
        int place = start;
        int number = items[place];
        start = (start + 1) % k;
        held--;
        return number;  // viz: out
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
