#include <bits/stdc++.h>
using namespace std;

class Site {
public:
    Site(int opening) {
        // TODO: what the site must remember
    }

    void put(int no, int roll, const string& text, int start) {
    }

    void promise(int last, int until) {
    }

    string ask(int now, int roll) {
        return "origin";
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
