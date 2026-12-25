#include <bits/stdc++.h>
using namespace std;

class TicketLine {
    deque<pair<string, long long>> groups;
    long long people = 0;
    bool turned = false;

public:
    long long join(const string& name, long long k) {
        bool merge = !groups.empty() && (turned ? groups.front() : groups.back()).first == name;
        if (merge) (turned ? groups.front() : groups.back()).second += k;
        else if (turned) groups.push_front({name, k});
        else groups.push_back({name, k});
        people += k;  // viz: join
        return people;
    }
    string serve(long long k) {
        if (people == 0) return "";
        k = min(k, people);
        people -= k;
        string last;
        while (k > 0) {
            auto& g = turned ? groups.back() : groups.front();
            last = g.first;
            long long take = min(k, g.second);
            k -= take;
            g.second -= take;  // viz: serve
            if (g.second == 0) {
                if (turned) groups.pop_back();
                else groups.pop_front();
            }
        }
        return last;
    }
    long long quit(long long k) {
        if (k > people) return -1;
        people -= k;
        while (k > 0) {
            auto& g = turned ? groups.front() : groups.back();
            long long take = min(k, g.second);
            k -= take;
            g.second -= take;
            if (g.second == 0) {
                if (turned) groups.pop_front();
                else groups.pop_back();
            }
        }
        return people;
    }
    string turn() {
        turned = !turned;  // viz: turn
        if (groups.empty()) return "EMPTY";
        return (turned ? groups.back() : groups.front()).first;
    }
    string front() {
        if (groups.empty()) return "EMPTY";
        const auto& g = turned ? groups.back() : groups.front();
        return g.first + " " + to_string(g.second);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    TicketLine line;
    while (q--) {
        string cmd, name;
        long long k;
        cin >> cmd;
        if (cmd == "JOIN") {
            cin >> name >> k;
            cout << line.join(name, k) << '\n';
        } else if (cmd == "SERVE") {
            cin >> k;
            string last = line.serve(k);
            cout << (last.empty() ? "NOT ENOUGH" : last) << '\n';
        } else if (cmd == "QUIT") {
            cin >> k;
            long long left = line.quit(k);
            if (left < 0) cout << "NOT ENOUGH\n";
            else cout << left << '\n';
        } else if (cmd == "TURN") {
            cout << line.turn() << '\n';
        } else {
            cout << line.front() << '\n';
        }
    }
    return 0;
}
