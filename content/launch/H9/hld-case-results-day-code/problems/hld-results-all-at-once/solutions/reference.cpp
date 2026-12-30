#include <bits/stdc++.h>
using namespace std;

class Site {
    struct Message {
        int no;
        string text;
        int start;
    };

    int opening;
    unordered_map<int, vector<Message>> results;
    unordered_set<int> held;
    vector<pair<int, int>> waiting;  // last, until
    int whole = 0;                   // all messages from 1 to this one are here
    int sure_until = 0;

    // A promise counts once no message up to its number is missing; the others keep waiting.
    void use_promises() {
        vector<pair<int, int>> still;
        for (auto [last, until] : waiting) {
            if (last <= whole) sure_until = max(sure_until, until);
            else still.push_back({last, until});
        }
        waiting = still;
    }

public:
    Site(int opening) : opening(opening) {}

    void put(int no, int roll, const string& text, int start) {
        if (!held.insert(no).second) return;
        results[roll].push_back({no, text, start});
        while (held.count(whole + 1)) whole++;
        use_promises();
    }

    void promise(int last, int until) {
        waiting.push_back({last, until});
        use_promises();
    }

    string ask(int now, int roll) {
        if (now < opening) return "wait";
        if (now >= sure_until) return "origin";
        const Message* best = nullptr;
        for (const Message& m : results[roll]) {
            if (m.start > now) continue;
            if (!best || make_pair(m.start, m.no) > make_pair(best->start, best->no)) best = &m;
        }
        return best ? best->text : "unknown";
    }
};

// ---- The program around your class: the office and the way to the sites. ----
struct Written {
    int roll;
    string text;
    int start;
};

int main() {
    int q, count, opening;
    cin >> q >> count >> opening;
    vector<Site> sites(count, Site(opening));
    vector<Written> written;
    for (int i = 1; i < q; i++) {
        string kind;
        cin >> kind;
        if (kind == "write") {
            Written m;
            cin >> m.roll >> m.text >> m.start;
            written.push_back(m);
        } else if (kind == "bring") {
            int site, no;
            cin >> site >> no;
            const Written& m = written[no - 1];
            sites[site - 1].put(no, m.roll, m.text, m.start);
        } else if (kind == "promise") {
            int site, last, until;
            cin >> site >> last >> until;
            sites[site - 1].promise(last, until);
        } else {
            int now, site, roll;
            cin >> now >> site >> roll;
            cout << sites[site - 1].ask(now, roll) << "\n";
        }
    }
}
