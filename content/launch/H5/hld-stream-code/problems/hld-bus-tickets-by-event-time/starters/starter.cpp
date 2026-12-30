#include <bits/stdc++.h>
using namespace std;

// The count of one route in one final window.
struct FinalCount {
    int start, route, count;
};

class Tickets {
public:
    Tickets(int feeds, int size, int late) {
        // TODO: what do you keep for each feed, and for each window?
    }

    bool add(int feed, int route, int time) {
        return true;
    }

    void close(int feed) {
    }

    // The method final of the statement.
    vector<FinalCount> finals() {
        return {};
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
