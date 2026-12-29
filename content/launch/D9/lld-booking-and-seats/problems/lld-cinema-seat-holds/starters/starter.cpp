#include <bits/stdc++.h>
using namespace std;

struct Till {
    virtual ~Till() = default;
    virtual bool charge(const string& who, int amount) = 0;
};

class Cinema {
public:
    Cinema(shared_ptr<Till> till, int holdFor) {} // TODO
    bool addShow(const string& show) { return false; }
    int addSeats(const string& show, const string& kind, int price, int count) { return 0; }
    int hold(const string& show, const string& who, const vector<int>& seats, int now) { return 0; }
    string pay(int number, int now) { return ""; }
    bool release(int number, int now) { return false; }
    vector<int> free(const string& show, const string& kind, int now) const { return {}; }
};

// ---- The program around your classes. ----
class Wallets : public Till {
public:
    map<string, int> money;
    bool charge(const string& who, int amount) override {
        bool ok = money[who] >= amount;
        if (ok) money[who] -= amount;
        cout << "till " << who << " " << amount << (ok ? " yes\n" : " no\n");
        return ok;
    }
};

int main() {
    int q;
    cin >> q;
    shared_ptr<Wallets> till;
    unique_ptr<Cinema> cinema;
    while (q--) {
        string name, a, b;
        int n, m, k;
        cin >> name;
        if (name == "new") {
            cin >> n;
            till = make_shared<Wallets>();
            cinema = make_unique<Cinema>(till, n);
        } else if (name == "wallet") { cin >> a >> n; till->money[a] += n; }
        else if (name == "show") { cin >> a; cout << (cinema->addShow(a) ? "yes" : "no") << "\n"; }
        else if (name == "seats") { cin >> a >> b >> n >> m; cout << cinema->addSeats(a, b, n, m) << "\n"; }
        else if (name == "hold") {
            cin >> a >> b >> n >> k;
            vector<int> seats(k);
            for (int& s : seats) cin >> s;
            cout << cinema->hold(a, b, seats, n) << "\n";
        } else if (name == "pay") {
            cin >> n >> m;
            string word = cinema->pay(n, m);
            cout << word << "\n";
        } else if (name == "release") { cin >> n >> m; cout << (cinema->release(n, m) ? "yes" : "no") << "\n"; }
        else {
            cin >> a >> b >> n;
            string text;
            for (int s : cinema->free(a, b, n)) text += (text.empty() ? "" : " ") + to_string(s);
            cout << (text.empty() ? "-" : text) << "\n";
        }
    }
}
