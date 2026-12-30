#include <bits/stdc++.h>
using namespace std;

// What a take returns: the report's name, and a number of your choice that the program gives back.
struct Lent {
    string name;
    long long receipt;
};

class LeaseQueue {
    struct Report {
        string name;
        int free_from;         // the time from which it may be lent
        long long latest = 0;  // the number of its latest take, 0 before the first
    };

    int lease;
    vector<Report> line;  // in the order they were added
    long long takes = 0;

    // The report this receipt still holds, or the end of the line when the receipt is good no more.
    vector<Report>::iterator held_by(int now, long long receipt) {
        return find_if(line.begin(), line.end(),
                       [&](const Report& r) { return r.latest == receipt && now < r.free_from; });
    }

public:
    LeaseQueue(int lease) : lease(lease) {}

    void add(int now, const string& name) {
        line.push_back({name, now});
    }

    optional<Lent> take(int now) {
        for (Report& report : line) {
            if (report.free_from <= now) {
                report.latest = ++takes;
                report.free_from = now + lease;
                return Lent{report.name, takes};
            }
        }
        return nullopt;
    }

    bool ack(int now, long long receipt) {
        auto report = held_by(now, receipt);
        if (report == line.end()) return false;
        line.erase(report);
        return true;
    }

    bool extend(int now, long long receipt) {
        auto report = held_by(now, receipt);
        if (report == line.end()) return false;
        report->free_from = now + lease;
        return true;
    }
};

// ---- The program around your class. ----
int main() {
    int q, lease;
    cin >> q >> lease;
    LeaseQueue queue(lease);
    map<string, long long> receipts;
    for (int i = 1; i < q; i++) {
        string kind, x;
        int now;
        cin >> kind >> now >> x;
        if (kind == "add") {
            queue.add(now, x);
        } else if (kind == "take") {
            optional<Lent> lent = queue.take(now);
            if (lent) receipts[x] = lent->receipt;
            cout << x << " " << (lent ? lent->name : "nothing") << "\n";
        } else if (kind == "crash") {
            receipts.erase(x);
        } else if (receipts.count(x)) {
            bool good = kind == "ack" ? queue.ack(now, receipts[x]) : queue.extend(now, receipts[x]);
            cout << x << (good ? " yes\n" : " no\n");
        }
    }
}
