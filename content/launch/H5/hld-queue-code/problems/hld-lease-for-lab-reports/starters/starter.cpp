#include <bits/stdc++.h>
using namespace std;

// What a take returns: the report's name, and a number of your choice that the program gives back.
struct Lent {
    string name;
    long long receipt;
};

class LeaseQueue {
public:
    LeaseQueue(int lease) {
        // TODO: keep the lease, and what you need for each report
    }

    void add(int now, const string& name) {
    }

    optional<Lent> take(int now) {
        return nullopt;
    }

    bool ack(int now, long long receipt) {
        return false;
    }

    bool extend(int now, long long receipt) {
        return false;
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
