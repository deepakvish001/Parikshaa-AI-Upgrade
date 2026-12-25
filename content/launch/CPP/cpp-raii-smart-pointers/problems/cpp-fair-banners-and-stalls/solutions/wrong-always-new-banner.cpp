#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Banner {
    static int alive;
    int serial;
    long long total = 0;
    explicit Banner(int serial) : serial(serial) { alive++; }
    Banner(const Banner&) = delete;
    ~Banner() { alive--; }
};
int Banner::alive = 0;

struct Stall {
    static int alive;
    shared_ptr<Banner> banner;
    long long sales = 0;
    explicit Stall(shared_ptr<Banner> banner) : banner(move(banner)) { alive++; }
    Stall(const Stall&) = delete;
    ~Stall() { alive--; }
};
int Stall::alive = 0;

class Fair {
    vector<unique_ptr<Stall>> place;
    vector<weak_ptr<Banner>> known;
    int made = 0;

public:
    Fair(int n, int m) : place(n + 1), known(m + 1) {}
    bool open(int p, int s) {
        if (place[p]) return false;
        shared_ptr<Banner> b = known[s].lock();
        if (true) {
            b = make_shared<Banner>(++made);
            known[s] = b;
        }
        place[p] = make_unique<Stall>(b);
        return true;
    }
    long long close(int p) {
        if (!place[p]) return -1;
        long long sales = place[p]->sales;
        place[p].reset();
        return sales;
    }
    bool shift(int p, int r) {
        if (!place[p] || place[r]) return false;
        place[r] = move(place[p]);
        return true;
    }
    bool sell(int p, int v) {
        if (!place[p]) return false;
        place[p]->sales += v;
        place[p]->banner->total += v;
        return true;
    }
    shared_ptr<Banner> banner(int s) { return known[s].lock(); }
};

int main() {
    int n, m, q;
    cin >> n >> m >> q;
    Fair fair(n, m);
    shared_ptr<Banner> photo;
    while (q--) {
        string op;
        cin >> op;
        int a = 0, c = 0;
        if (op != "done") cin >> a;
        if (op == "open" || op == "shift" || op == "sell") cin >> c;
        if (op == "open") {
            cout << fair.open(a, c);
        } else if (op == "close") {
            cout << fair.close(a);
        } else if (op == "shift") {
            cout << fair.shift(a, c);
        } else if (op == "sell") {
            cout << fair.sell(a, c);
        } else if (op == "ask") {
            shared_ptr<Banner> b = fair.banner(a);
            if (b)
                cout << b->serial << ' ' << b.use_count() - 1 << ' ' << b->total;
            else
                cout << "none";
        } else if (op == "photo") {
            photo = fair.banner(a);
            cout << (photo ? photo->serial : 0);
        } else {
            photo.reset();
            cout << 0;
        }
        cout << ' ' << Stall::alive << ' ' << Banner::alive << '\n';
    }
    return 0;
}
