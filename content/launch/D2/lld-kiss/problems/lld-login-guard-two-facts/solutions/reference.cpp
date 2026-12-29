#include <bits/stdc++.h>
using namespace std;

class LoginGuard {
    int limit, wait;
    int wrongTries = 0;
    int lockedUntil = 0;

public:
    LoginGuard(int limit, int wait) : limit(limit), wait(wait) {}

    string tryLogin(bool right, int now) {
        if (secondsLeft(now) > 0) return "locked";
        if (right) {
            wrongTries = 0;
            return "in";
        }
        wrongTries++;
        if (wrongTries >= limit) {
            lockedUntil = now + wait;
            wrongTries = 0;
        }
        return "wrong";
    }

    int secondsLeft(int now) const { return max(0, lockedUntil - now); }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, unique_ptr<LoginGuard>> guards;
    while (q--) {
        string command, name;
        int a, b;
        cin >> command >> name >> a;
        if (command == "guard") {
            cin >> b;
            guards[name] = make_unique<LoginGuard>(a, b);
        } else if (command == "left") {
            cout << guards[name]->secondsLeft(a) << "\n";
        } else {
            cout << guards[name]->tryLogin(command == "right", a) << "\n";
        }
    }
}
