#include <bits/stdc++.h>
using namespace std;

class BusDesk {
    // add your own fields

public:
    BusDesk(int seatCount, int limit) {
        // TODO: your code here
    }

    string book(const string& name, int old) {
        // TODO: your code here
        return "";
    }

    string cancel(int i) {
        // TODO: your code here
        return "";
    }

    string status(int i) {
        // TODO: your code here
        return "";
    }

    string at(int k) {
        // TODO: your code here
        return "";
    }

    string report() {
        // TODO: your code here
        return "";
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, w, q;
    cin >> n >> w >> q;
    BusDesk desk(n, w);
    while (q--) {
        string command;
        cin >> command;
        if (command == "BOOK") {
            string name;
            int old;
            cin >> name >> old;
            cout << desk.book(name, old) << '\n';
        } else if (command == "REPORT") {
            cout << desk.report() << '\n';
        } else {
            int x;
            cin >> x;
            if (command == "CANCEL") cout << desk.cancel(x) << '\n';
            else if (command == "STATUS") cout << desk.status(x) << '\n';
            else cout << desk.at(x) << '\n';
        }
    }
    return 0;
}
