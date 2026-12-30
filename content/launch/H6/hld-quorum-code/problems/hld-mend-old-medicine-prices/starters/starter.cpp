#include <bits/stdc++.h>
using namespace std;

// Tells the shop the price it asked for. For a failed read version and price are nullopt.
using Answer = function<void(const string& rid, optional<int> version, optional<int> price)>;
// Gives a node a newer copy.
using Mend = function<void(const string& rid, int node, int version, int price)>;

class Reader {
public:
    Reader(int r, Answer answer, Mend mend) {
        // TODO: keep what you need
    }

    void start(const string& rid) {
    }

    void reply(const string& rid, int node, int version, int price) {
    }

    void close(const string& rid) {
    }
};

// ---- The program around your class. ----
int main() {
    int q, r;
    cin >> q >> r;
    auto answer = [](const string& rid, optional<int> version, optional<int> price) {
        if (version && price) cout << rid << " answer " << *price << " v" << *version << "\n";
        else cout << rid << " failed\n";
    };

    auto mend = [](const string& rid, int node, int version, int price) {
        cout << rid << " mend " << node << " to " << price << " v" << version << "\n";
    };

    Reader reader(r, answer, mend);
    for (int i = 1; i < q; i++) {
        string kind, rid;
        cin >> kind >> rid;
        if (kind == "start") {
            reader.start(rid);
        } else if (kind == "close") {
            reader.close(rid);
        } else {
            int node, version, price;
            cin >> node >> version >> price;
            reader.reply(rid, node, version, price);
        }
    }
}
