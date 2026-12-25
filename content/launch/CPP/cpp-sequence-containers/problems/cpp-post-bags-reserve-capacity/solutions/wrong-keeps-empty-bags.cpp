#include <iostream>
#include <vector>
using namespace std;

struct Letter {
    static long long copies, moves;
    int stamp;
    char address[60] = {};
    explicit Letter(int s) : stamp(s) {}
    Letter(const Letter& o) : stamp(o.stamp) { copies++; }
    Letter(Letter&& o) noexcept : stamp(o.stamp) { moves++; }
    Letter& operator=(const Letter& o) {
        stamp = o.stamp;
        copies++;
        return *this;
    }
    Letter& operator=(Letter&& o) noexcept {
        stamp = o.stamp;
        moves++;
        return *this;
    }
};
long long Letter::copies = 0;
long long Letter::moves = 0;

class PostOffice {
    int room;
    vector<vector<Letter>> bags;

public:
    PostOffice(int room) : room(room) {}

    Letter* add(int stamp) {
        if (bags.empty() || (int)bags.back().size() == room) {
            bags.emplace_back();
            bags.back().reserve(room);
        }
        bags.back().emplace_back(stamp);
        return &bags.back().back();
    }

    void takeLast() {
        if (bags.empty()) return;
        if (bags.back().empty()) bags.pop_back();
        if (!bags.empty()) bags.back().pop_back();
    }

    int stampAt(int b, int k) const {
        if (b > (int)bags.size() || k > (int)bags[b - 1].size()) return -1;
        return bags[b - 1][k - 1].stamp;
    }

    int bagCount() const { return bags.size(); }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int room, q;
    cin >> room >> q;
    PostOffice office(room);
    vector<Letter*> kept;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 1) {
            int stamp;
            cin >> stamp;
            kept.push_back(office.add(stamp));
        } else if (kind == 3) {
            office.takeLast();
            if (!kept.empty()) kept.pop_back();
        } else {
            int b, k;
            cin >> b >> k;
            cout << office.stampAt(b, k) << '\n';
        }
    }
    cout << office.bagCount() << ' ' << kept.size() << '\n';
    cout << Letter::copies << ' ' << Letter::moves << ' ';
    if (Letter::copies == 0 && Letter::moves == 0) {
        long long total = 0;
        for (Letter* p : kept) total += p->stamp;
        cout << total << '\n';
    } else {
        cout << "moved\n";
    }
    return 0;
}
