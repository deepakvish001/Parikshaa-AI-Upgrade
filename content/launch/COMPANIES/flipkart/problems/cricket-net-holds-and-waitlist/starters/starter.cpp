#include <bits/stdc++.h>
using namespace std;

class Academy {
    // TODO: your state here

public:
    Academy(int c, long long h) {
        // TODO
    }
    string book(long long t, int x, int pr) {
        return "";
    }
    string pay(long long t, int x) {
        return "";
    }
    string cancel(long long t, int x) {
        return "";
    }
    string status(long long t, int x) {
        return "";
    }
    string report(long long t) {
        return "";
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int c, q;
    long long h;
    cin >> c >> h >> q;
    Academy academy(c, h);
    while (q--) {
        string cmd, reply;
        long long t;
        int x = 0, pr = 0;
        cin >> cmd >> t;
        if (cmd != "REPORT") cin >> x;
        if (cmd == "BOOK") { cin >> pr; reply = academy.book(t, x, pr); }
        else if (cmd == "PAY") reply = academy.pay(t, x);
        else if (cmd == "CANCEL") reply = academy.cancel(t, x);
        else if (cmd == "STATUS") reply = academy.status(t, x);
        else reply = academy.report(t);
        cout << reply << '\n';  // viz: run
    }
    return 0;
}
