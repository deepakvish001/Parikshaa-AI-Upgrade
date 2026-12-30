#include <bits/stdc++.h>
using namespace std;

// One change of an account, under the request's own key.
struct Line {
    string key;
    long long change;
};

// An account's day: the balance just before it, and its changes in order.
struct Page {
    long long start;
    vector<Line> lines;
};

class Ledger {
public:
    Ledger(long long limit, long long rate) {
        // TODO: the balances, the entries, the keys that are used up
    }

    string pay(const string& key, int day, const string& giver, const string& taker, long long amount) {
        return "done";
    }

    string refund(const string& key, int day, const string& paid, long long amount) {
        return "done";
    }

    long long balance(const string& name) {
        return 0;
    }

    Page page(const string& name, int day) {
        return {0, {}};
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    long long limit, rate;
    cin >> q >> limit >> rate;
    Ledger ledger(limit, rate);
    set<string> names{"bank", "market"};
    for (int i = 1; i < q; i++) {
        string kind, word, giver, taker;
        int day;
        long long amount;
        cin >> kind;
        if (kind == "check") {
            long long total = 0;
            for (const string& name : names) total += ledger.balance(name);
            cout << "total " << total << "\n";
            continue;
        }
        cin >> word;
        cout << word << " ";
        if (kind == "pay") {
            cin >> day >> giver >> taker >> amount;
            names.insert({giver, taker});
            cout << ledger.pay(word, day, giver, taker, amount);
        } else if (kind == "refund") {
            string paid;
            cin >> day >> paid >> amount;
            cout << ledger.refund(word, day, paid, amount);
        } else if (kind == "balance") {
            cout << ledger.balance(word);
        } else {
            cin >> day;
            Page page = ledger.page(word, day);
            cout << page.start;
            for (const Line& line : page.lines) cout << " " << line.key << ":" << showpos << line.change << noshowpos;
        }
        cout << "\n";
    }
}
