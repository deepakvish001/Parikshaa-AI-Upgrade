#include <bits/stdc++.h>
using namespace std;

// One line for the billing office.
struct Line {
    int minute;
    string ad;
    int count;
};

class Clicks {
    using Place = pair<int, string>;  // minute, ad
    struct Click {
        int at;
        string ad;
    };

    int wait, keep;
    set<string> ids;                            // every id that was ever counted
    map<string, vector<Click>> by_phone;        // the counted clicks of a phone
    map<string, vector<pair<int, int>>> spans;  // the fake spans of a phone
    map<Place, int> count, sent;                // what is true now, and what the office was last told
    set<Place> changed;                         // places touched since they were last looked at

    // Every change of a count goes through here, so none is missed by the next close.
    void move(const Click& click, int step) {
        Place place{click.at / 60, click.ad};
        count[place] += step;
        changed.insert(place);
    }

    static int value(const map<Place, int>& counts, const Place& place) {
        auto it = counts.find(place);
        return it == counts.end() ? 0 : it->second;
    }

public:
    Clicks(int wait, int keep) : wait(wait), keep(keep) {}

    bool click(int now, const string& id, const string& phone, const string& ad, int at) {
        if (ids.count(id) || now - at > keep) return false;
        for (auto [start, end] : spans[phone])
            if (start <= at && at <= end) return false;
        ids.insert(id);
        by_phone[phone].push_back({at, ad});
        move({at, ad}, 1);
        return true;
    }

    void fraud(const string& phone, int start, int end) {
        spans[phone].push_back({start, end});
        vector<Click> honest;
        for (const Click& click : by_phone[phone]) {
            if (start <= click.at && click.at <= end) move(click, -1);
            else honest.push_back(click);
        }
        by_phone[phone] = honest;
    }

    int live(const string& ad, int minute) {
        return value(count, {minute, ad});
    }

    vector<Line> close(int now) {
        vector<Line> lines;
        // The places stand by minute, so the first one that is not ready ends the walk.
        while (!changed.empty() && now >= 60 * (changed.begin()->first + 1) + wait) {
            Place place = *changed.begin();
            changed.erase(changed.begin());
            if (count[place] == value(sent, place)) continue;
            sent[place] = count[place];
            lines.push_back({place.first, place.second, count[place]});
        }
        return lines;
    }

    int bill(const string& ad, int first, int last) {
        int sum = 0;
        for (int minute = first; minute <= last; minute++) sum += value(sent, {minute, ad});
        return sum;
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
