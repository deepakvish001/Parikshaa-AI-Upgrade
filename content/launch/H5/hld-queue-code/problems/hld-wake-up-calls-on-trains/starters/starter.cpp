#include <bits/stdc++.h>
using namespace std;

class WakeCalls {
public:
    WakeCalls() {
        // TODO: how will you find the earliest call, and forget a replaced one?
    }

    void book(int now, const string& seat, int at) {
    }

    bool cancel(int now, const string& seat) {
        return false;
    }

    vector<string> due(int now, int limit) {
        return {};
    }

    optional<int> wait(int now) {
        return nullopt;
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    WakeCalls calls;
    while (q-- > 0) {
        string kind, seat;
        int now, x;
        cin >> kind >> now;
        if (kind == "book") {
            cin >> seat >> x;
            calls.book(now, seat, x);
        } else if (kind == "cancel") {
            cin >> seat;
            cout << (calls.cancel(now, seat) ? "cancelled\n" : "no booking\n");
        } else if (kind == "due") {
            cin >> x;
            vector<string> seats = calls.due(now, x);
            cout << "call";
            for (const string& s : seats) cout << " " << s;
            cout << (seats.empty() ? " -\n" : "\n");
        } else {
            optional<int> seconds = calls.wait(now);
            cout << "sleep " << (seconds ? to_string(*seconds) : "-") << "\n";
        }
    }
}
