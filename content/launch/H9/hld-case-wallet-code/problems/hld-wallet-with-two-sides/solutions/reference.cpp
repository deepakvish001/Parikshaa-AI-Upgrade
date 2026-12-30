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
    using Request = tuple<string, string, string, long long>;  // the method and its values
    struct Entry {
        int day;
        string key;
        long long change, after;
    };
    struct Payment {
        string giver, taker;
        long long total, fee, refunded;
    };

    long long limit, rate;
    unordered_map<string, long long> now;
    unordered_map<string, vector<Entry>> entries;
    unordered_map<string, Request> used;  // key -> the request that used it up
    unordered_map<string, Payment> payments;
    map<pair<string, int>, long long> spent;  // giver, day -> the sum of that day

    // One side of a request. The two methods write all sides of it, or nothing.
    void write(const string& key, int day, const string& name, long long change) {
        if (change == 0) return;
        now[name] += change;
        entries[name].push_back({day, key, change, now[name]});
    }

public:
    Ledger(long long limit, long long rate) : limit(limit), rate(rate) {}

    string pay(const string& key, int day, const string& giver, const string& taker, long long amount) {
        Request request{"pay", giver, taker, amount};
        if (auto old = used.find(key); old != used.end()) return old->second == request ? "done" : "clash";
        long long fee = 0;
        if (giver != "bank") {
            long long& sum = spent[{giver, day}];
            if (balance(giver) < amount) return "short";
            if (sum + amount > limit) return "limit";
            sum += amount;
            fee = amount * rate / 1000;
        }
        used[key] = request;
        payments[key] = {giver, taker, amount, fee, 0};
        write(key, day, giver, -amount);
        write(key, day, taker, amount - fee);
        write(key, day, "market", fee);
        return "done";
    }

    string refund(const string& key, int day, const string& paid, long long amount) {
        Request request{"refund", paid, "", amount};
        if (auto old = used.find(key); old != used.end()) return old->second == request ? "done" : "clash";
        auto it = payments.find(paid);
        if (it == payments.end()) return "unknown";
        Payment& p = it->second;
        long long after = p.refunded + amount;
        if (after > p.total) return "over";
        long long back = p.fee * after / p.total - p.fee * p.refunded / p.total;
        if (balance(p.taker) < amount - back) return "short";
        used[key] = request;
        p.refunded = after;
        write(key, day, p.giver, amount);
        write(key, day, p.taker, back - amount);
        write(key, day, "market", -back);
        return "done";
    }

    long long balance(const string& name) {
        auto it = now.find(name);
        return it == now.end() ? 0 : it->second;
    }

    Page page(const string& name, int day) {
        const vector<Entry>& all = entries[name];
        auto at = lower_bound(all.begin(), all.end(), day, [](const Entry& e, int d) { return e.day < d; });
        Page found{at == all.begin() ? 0 : prev(at)->after, {}};
        for (; at != all.end() && at->day == day; ++at) found.lines.push_back({at->key, at->change});
        return found;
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
