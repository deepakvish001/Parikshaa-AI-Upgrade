#include <bits/stdc++.h>
using namespace std;

class WakeCalls {
    using Call = tuple<int, int, string>;  // at, number, seat

    priority_queue<Call, vector<Call>, greater<Call>> heap;  // dead entries too
    unordered_map<string, int> live;                         // seat -> the number of its present booking
    int number = 0;

    // The time of the earliest live booking, or nullopt; dead entries on the top are thrown away.
    optional<int> earliest() {
        while (!heap.empty()) {
            auto& [at, number, seat] = heap.top();
            auto booking = live.find(seat);
            if (booking != live.end() && booking->second == number) return at;
            heap.pop();
        }
        return nullopt;
    }

public:
    void book(int now, const string& seat, int at) {
        live[seat] = ++number;
        heap.push({at, number, seat});
    }

    bool cancel(int now, const string& seat) {
        return live.erase(seat) > 0;
    }

    vector<string> due(int now, int limit) {
        vector<string> out;
        while ((int)out.size() < limit) {
            optional<int> at = earliest();
            if (!at || *at > now) break;
            out.push_back(get<2>(heap.top()));
            heap.pop();
            live.erase(out.back());
        }
        return out;
    }

    optional<int> wait(int now) {
        optional<int> at = earliest();
        if (!at) return nullopt;
        return max(0, *at - now);
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    WakeCalls calls;
    while (q-- > 0) {
        string kind, seat;
        int now, x;
        cin >> kind >> now;
        if (kind == "book") {
            cin >> seat >> x;
            calls.book(now, seat, x);
        } else if (kind == "cancel") {
            cin >> seat;
            cout << (calls.cancel(now, seat) ? "cancelled\n" : "no booking\n");
        } else if (kind == "due") {
            cin >> x;
            vector<string> seats = calls.due(now, x);
            cout << "call";
            for (const string& s : seats) cout << " " << s;
            cout << (seats.empty() ? " -\n" : "\n");
        } else {
            optional<int> seconds = calls.wait(now);
            cout << "sleep " << (seconds ? to_string(*seconds) : "-") << "\n";
        }
    }
}
