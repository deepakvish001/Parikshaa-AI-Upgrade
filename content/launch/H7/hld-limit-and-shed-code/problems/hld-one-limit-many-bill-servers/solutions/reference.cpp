#include <bits/stdc++.h>
using namespace std;

// What one server said in a sync: `said` is what its `report` returned.
struct Report {
    int number;
    vector<long long> said;
};

class Server {
    int number, window, first;
    int begun = -1;
    long long passes = 0, came = 0;

    // Every method comes here first: a new window starts with new passes and no payments.
    void turn(int now) {
        if (now / window == begun) return;
        begun = now / window;
        passes = first;
        came = 0;
    }

public:
    Server(int number, int n, int limit, int window) : number(number), window(window), first(limit / n + (number < limit % n ? 1 : 0)) {}

    bool allow(int now) {
        turn(now);
        came++;
        if (passes == 0) return false;
        passes--;
        return true;
    }

    // Its passes and its need.
    vector<long long> report(int now) {
        turn(now);
        return {passes, 1 + came};
    }

    void learn(int now, const vector<Report>& reports) {
        long long pool = 0, total = 0;
        for (const Report& r : reports) {
            pool += r.said[0];
            total += r.said[1];
        }
        long long over = pool;
        for (const Report& r : reports) over -= pool * r.said[1] / total;
        for (int i = 0; i < (int)reports.size(); i++) {
            const Report& r = reports[i];
            if (r.number == number) passes = pool * r.said[1] / total + (i < over ? 1 : 0);
        }
        came = 0;
    }
};

// ---- The program around your class. ----
int main() {
    string line;
    getline(cin, line);
    int q = stoi(line), n, limit, window;
    getline(cin, line);
    istringstream(line) >> n >> limit >> window;
    vector<Server> servers;
    for (int i = 0; i < n; i++) servers.emplace_back(i, n, limit, window);
    for (int i = 1; i < q; i++) {
        getline(cin, line);
        istringstream words(line);
        string kind;
        int now, number;
        words >> kind >> now;
        if (kind == "pay") {
            words >> number;
            cout << number << (servers[number].allow(now) ? " sent\n" : " refused\n");
            continue;
        }
        vector<Report> reports;
        while (words >> number) reports.push_back({number, servers[number].report(now)});
        for (const Report& r : reports) servers[r.number].learn(now, reports);
    }
}
