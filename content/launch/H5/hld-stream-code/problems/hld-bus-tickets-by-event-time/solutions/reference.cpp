#include <bits/stdc++.h>
using namespace std;

// The count of one route in one final window.
struct FinalCount {
    int start, route, count;
};

class Tickets {
    int size, late;
    map<int, optional<int>> top;      // open feed -> its largest time, empty when it has sent nothing
    map<int, map<int, int>> windows;  // start -> route -> count

    // Every window that ends at this time or before is final.
    int mark() {
        int lowest = INT_MAX;
        for (auto& [feed, time] : top) {
            if (!time) return INT_MIN;
            lowest = min(lowest, *time);
        }
        return top.empty() ? INT_MAX : lowest - late;
    }

public:
    Tickets(int feeds, int size, int late) : size(size), late(late) {
        for (int feed = 0; feed < feeds; feed++) top[feed] = nullopt;
    }

    bool add(int feed, int route, int time) {
        int start = time - time % size;
        if (start + size <= mark()) return false;
        windows[start][route]++;
        top[feed] = max(top[feed].value_or(0), time);
        return true;
    }

    void close(int feed) {
        top.erase(feed);
    }

    // The method final of the statement.
    vector<FinalCount> finals() {
        int until = mark();
        vector<FinalCount> out;
        while (!windows.empty() && windows.begin()->first + size <= until) {
            auto& [start, counts] = *windows.begin();
            for (auto [route, count] : counts) out.push_back({start, route, count});
            windows.erase(windows.begin());
        }
        return out;
    }
};

// ---- The program around your class. ----
int main() {
    int q, feeds, size, late;
    cin >> q >> feeds >> size >> late;
    Tickets tickets(feeds, size, late);
    for (int i = 1; i < q; i++) {
        string kind;
        int feed, route, time;
        cin >> kind >> feed;
        if (kind == "close") {
            tickets.close(feed);
        } else {
            cin >> route >> time;
            if (!tickets.add(feed, route, time)) cout << i << " late\n";
        }
        for (const FinalCount& f : tickets.finals())
            cout << i << " final " << f.start << " " << f.route << " " << f.count << "\n";
    }
}
