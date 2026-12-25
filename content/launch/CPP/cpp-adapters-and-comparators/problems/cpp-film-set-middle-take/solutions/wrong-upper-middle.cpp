#include <functional>
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

struct Entry {
    int rating, take, version;
    bool operator<(const Entry& o) const {
        if (rating != o.rating) return rating < o.rating;
        return take < o.take;
    }
    bool operator>(const Entry& o) const { return o < *this; }
};

class Reel {
    priority_queue<Entry> low;
    priority_queue<Entry, vector<Entry>, greater<Entry>> high;
    vector<int> version{0}, side{0}, value{0};
    int lowLive = 0, highLive = 0;

    bool dead(const Entry& e) const { return e.version != version[e.take]; }

    template <class Heap>
    void clean(Heap& h) {
        while (!h.empty() && dead(h.top())) h.pop();
    }

    void balance() {
        clean(low);
        clean(high);
        while (lowLive > highLive + 1) {
            Entry e = low.top();
            low.pop();
            high.push(e);
            side[e.take] = 2;
            lowLive--;
            highLive++;
            clean(low);
        }
        while (lowLive < highLive) {
            Entry e = high.top();
            high.pop();
            low.push(e);
            side[e.take] = 1;
            highLive--;
            lowLive++;
            clean(high);
        }
    }

    void insert(int take) {
        clean(low);
        clean(high);
        Entry e{value[take], take, version[take]};
        if (highLive > 0 && e > high.top()) {
            high.push(e);
            side[take] = 2;
            highLive++;
        } else {
            low.push(e);
            side[take] = 1;
            lowLive++;
        }
        balance();
    }

    void remove(int take) {
        if (side[take] == 1) lowLive--;
        else highLive--;
        side[take] = 0;
        version[take]++;
        balance();
    }

    bool kept(int take) const { return take < (int)side.size() && side[take] != 0; }

public:
    void shoot(int rating) {
        version.push_back(0);
        side.push_back(0);
        value.push_back(rating);
        insert((int)value.size() - 1);
    }
    void scrap(int take) {
        if (kept(take)) remove(take);
    }
    void rate(int take, int rating) {
        if (!kept(take)) return;
        remove(take);
        value[take] = rating;
        insert(take);
    }
    int middle() {
        clean(low);
        clean(high);
        if (highLive > 0 && lowLive == highLive) return high.top().take;
        return lowLive == 0 ? -1 : low.top().take;
    }
};

int main() {
    int q;
    cin >> q;
    Reel reel;
    while (q--) {
        char op;
        cin >> op;
        if (op == 'S') {
            int rating;
            cin >> rating;
            reel.shoot(rating);
        } else {
            int take, rating;
            cin >> take;
            if (op == 'X') {
                reel.scrap(take);
            } else {
                cin >> rating;
                reel.rate(take, rating);
            }
        }
        cout << reel.middle() << '\n';
    }
    return 0;
}
