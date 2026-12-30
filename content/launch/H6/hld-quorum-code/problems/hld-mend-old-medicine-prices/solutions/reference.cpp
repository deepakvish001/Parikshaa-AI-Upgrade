#include <bits/stdc++.h>
using namespace std;

// Tells the shop the price it asked for. For a failed read version and price are nullopt.
using Answer = function<void(const string& rid, optional<int> version, optional<int> price)>;
// Gives a node a newer copy.
using Mend = function<void(const string& rid, int node, int version, int price)>;

class Reader {
    // One open read: the version each node holds, by node number, and the newest copy seen.
    struct Read {
        map<int, int> held;
        int version = 0, price = 0;
    };

    int r;
    Answer answer;
    Mend mend;
    unordered_map<string, Read> reads;

public:
    Reader(int r, Answer answer, Mend mend) : r(r), answer(answer), mend(mend) {}

    void start(const string& rid) {
        reads[rid] = Read{};
    }

    void reply(const string& rid, int node, int version, int price) {
        Read& read = reads[rid];
        read.held[node] = version;
        if (version > read.version) read.version = version, read.price = price;
        int replies = read.held.size();
        if (replies < r) return;
        if (replies == r) answer(rid, read.version, read.price);
        for (auto& [other, holds] : read.held) {
            if (holds < read.version) {
                mend(rid, other, read.version, read.price);
                holds = read.version;
            }
        }
    }

    void close(const string& rid) {
        if ((int)reads[rid].held.size() < r) answer(rid, nullopt, nullopt);
        reads.erase(rid);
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
