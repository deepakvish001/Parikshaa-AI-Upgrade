#include <bits/stdc++.h>
using namespace std;

class LoginGuard {
    bool firstWrong = false, secondWrong = false, thirdWrong = false;
    bool isLocked = false, timeKnown = false, justOpened = false;
    int lockTime = 0;

public:
    LoginGuard(int limit, int wait) {}

    string tryLogin(bool right, int now) {
        if (isLocked && timeKnown) {
            if (now - lockTime < 30) return "locked";
            isLocked = false;
            timeKnown = false;
            justOpened = true;
        }
        if (justOpened) {
            firstWrong = secondWrong = thirdWrong = false;
            justOpened = false;
        }
        if (right) {
            firstWrong = secondWrong = false;
            return "in";
        }
        if (!firstWrong) firstWrong = true;
        else if (!secondWrong) secondWrong = true;
        else thirdWrong = true;
        if (thirdWrong) {
            isLocked = true;
            timeKnown = true;
            lockTime = now;
        }
        return "wrong";
    }

    int secondsLeft(int now) const {
        return 0; // TODO
    }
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
