#include <bits/stdc++.h>
using namespace std;

struct Token {
    int owner;
    long long priority;
    int stamp, born;
};

class Desk {
    unordered_map<long long, Token> live;
    priority_queue<tuple<long long, int, long long>> heap;
    unordered_map<long long, vector<pair<long long, int>>> mine;

public:
    string run(const string& kind, long long a, long long b, long long c, int stamp) {
        if (kind == "ADD") {
            if (live.count(a)) return "DUPLICATE";
            live[a] = {(int)b, c, stamp, stamp};
            mine[b].push_back({a, stamp});
            heap.push({c, -stamp, a});  // viz: push
            return "OK";
        }
        if (kind == "CANCEL") return live.erase(a) ? "OK" : "MISSING";
        if (kind == "BOOST") {
            auto it = live.find(a);
            if (it == live.end()) return "MISSING";
            it->second.priority += b;
            it->second.stamp = stamp;
            heap.push({it->second.priority, -stamp, a});  // viz: boost
            return to_string(it->second.priority);
        }
        if (kind == "SERVE") {
            while (!heap.empty()) {
                auto [priority, when, token] = heap.top();
                heap.pop();  // viz: pop
                auto it = live.find(token);
                if (it != live.end() && it->second.stamp == -when) {
                    live.erase(it);
                    return to_string(token);
                }
            }
            return "EMPTY";
        }
        int removed = 0;
        for (auto& [token, born] : mine[a]) {
            auto it = live.find(token);
            if (it != live.end() && it->second.born == born) {
                live.erase(it);
                removed++;
            }
        }
        mine.erase(a);
        return to_string(removed);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Desk desk;
    for (int i = 1; i <= q; i++) {
        string kind;
        long long a = 0, b = 0, c = 0;
        cin >> kind;
        if (kind == "ADD") cin >> a >> b >> c;
        else if (kind == "BOOST") cin >> a >> b;
        else if (kind != "SERVE") cin >> a;
        cout << desk.run(kind, a, b, c, i) << '\n';
    }
    return 0;
}
