#include <bits/stdc++.h>
using namespace std;

class Router {
    struct Replica {
        int holds = 0;        // the largest number reported
        optional<int> heard;  // the time of the last message
        int given = 0;        // reads sent to it
    };

    vector<Replica> replicas;
    int quiet;
    unordered_map<string, int> last;  // shop -> number of its last entry

public:
    Router(int n, int quiet) : replicas(n), quiet(quiet) {}

    void wrote(const string& shop, int number) { last[shop] = number; }

    void report(int now, int replica, int number) {
        Replica& r = replicas[replica - 1];
        r.holds = max(r.holds, number);
        r.heard = now;
    }

    int read(int now, const string& shop) {
        auto entry = last.find(shop);
        int need = entry != last.end() ? entry->second : 0;
        Replica* best = nullptr;
        for (Replica& r : replicas) {
            bool fit = r.holds >= need && r.heard && now - *r.heard <= quiet;
            if (fit && (best == nullptr || r.given < best->given)) best = &r;
        }
        if (best == nullptr) return 0;
        best->given++;
        return best - &replicas[0] + 1;
    }
};

// ---- The program around your class. ----
int main() {
    int q, n, quiet;
    cin >> q >> n >> quiet;
    Router router(n, quiet);
    int writes = 0;
    for (int i = 1; i < q; i++) {
        string kind, shop;
        int now;
        cin >> kind >> now;
        if (kind == "write") {
            cin >> shop;
            router.wrote(shop, ++writes);
        } else if (kind == "report") {
            int replica, number;
            cin >> replica >> number;
            router.report(now, replica, number);
        } else {
            cin >> shop;
            int server = router.read(now, shop);
            cout << shop << (server != 0 ? " replica " + to_string(server) : " primary") << "\n";
        }
    }
}
