#include <bits/stdc++.h>
using namespace std;

// One line for the billing office.
struct Line {
    int minute;
    string ad;
    int count;
};

class Clicks {
public:
    Clicks(int wait, int keep) {
        // TODO: what is true now, and what the office was told
    }

    bool click(int now, const string& id, const string& phone, const string& ad, int at) {
        return true;
    }

    void fraud(const string& phone, int start, int end) {
    }

    int live(const string& ad, int minute) {
        return 0;
    }

    vector<Line> close(int now) {
        return {};
    }

    int bill(const string& ad, int first, int last) {
        return 0;
    }
};

// ---- The program around your class. ----
int main() {
    int q, wait, keep;
    cin >> q >> wait >> keep;
    Clicks clicks(wait, keep);
    for (int i = 1; i < q; i++) {
        string what, id, phone, ad;
        int now, a, b;
        cin >> what;
        if (what == "click") {
            cin >> now >> id >> phone >> ad >> a;
            cout << (clicks.click(now, id, phone, ad, a) ? "counted\n" : "skipped\n");
        } else if (what == "fraud") {
            cin >> phone >> a >> b;
            clicks.fraud(phone, a, b);
        } else if (what == "live") {
            cin >> ad >> a;
            cout << clicks.live(ad, a) << "\n";
        } else if (what == "close") {
            cin >> now;
            vector<Line> lines = clicks.close(now);
            cout << (lines.empty() ? "sent nothing" : "sent");
            for (const Line& line : lines) cout << " " << line.minute << "/" << line.ad << "=" << line.count;
            cout << "\n";
        } else {
            cin >> ad >> a >> b;
            cout << clicks.bill(ad, a, b) << "\n";
        }
    }
}
