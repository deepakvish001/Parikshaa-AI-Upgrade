#include <bits/stdc++.h>
using namespace std;

class Train {
public:
    Train(int seats, int stops, int keep, int age) {
        // TODO: the settings, the seats, the tickets, the numbers shown
    }

    // The seat's number, or 0 when no seat is free on the whole way.
    int hold(int now, const string& name, int a, int b) {
        return 0;
    }

    bool pay(int now, const string& name) {
        return false;
    }

    bool cancel(int now, const string& name) {
        return false;
    }

    int count(int now, int a, int b) {
        return 0;
    }
};

// ---- The program around your class. ----
int main() {
    int q, seats, stops, keep, age;
    cin >> q >> seats >> stops >> keep >> age;
    Train train(seats, stops, keep, age);
    for (int i = 1; i < q; i++) {
        string word, name;
        int now, a, b;
        cin >> word >> now;
        if (word == "count") {
            cin >> a >> b;
            cout << a << "-" << b << " free " << train.count(now, a, b) << "\n";
            continue;
        }
        cin >> name;
        cout << name;
        if (word == "hold") {
            cin >> a >> b;
            int seat = train.hold(now, name, a, b);
            if (seat == 0) cout << " none\n";
            else cout << " seat " << seat << "\n";
        } else if (word == "pay") {
            cout << (train.pay(now, name) ? " paid\n" : " refund\n");
        } else {
            cout << (train.cancel(now, name) ? " back\n" : " nothing\n");
        }
    }
}
