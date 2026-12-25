#include <iostream>
#include <set>
#include <memory>
#include <vector>
using namespace std;

class Coach {
    int serial;
    int seats;
    static int total;
    static set<int> living;

public:
    Coach(int seats) : serial(++total), seats(seats) {
        living.insert(serial);
        cout << "+#" << serial << ' ' << seats << '\n';
    }
    Coach(const Coach& other) : serial(++total), seats(other.seats) {
        living.insert(serial);
        cout << "*#" << serial << "<#" << other.serial << '\n';
    }
    ~Coach() {
        living.erase(serial);
        cout << "-#" << serial << '\n';
    }
    Coach& add(int k) {
        seats += k;
        return *this;
    }
    void show() const { cout << '#' << serial << '=' << seats << '\n'; }
    static int made() { return total; }
    static int alive() {
        int n = 0;
        for (auto it = living.begin(); it != living.end(); ++it) n++;
        return n;
    }
};
int Coach::total = 0;
set<int> Coach::living;

void trial(Coach c, int a) {
    c.add(a).show();
}

int main() {
    ios::sync_with_stdio(false);
    int q;
    cin >> q;
    vector<unique_ptr<Coach>> yard;
    while (q--) {
        int t;
        cin >> t;
        if (t == 1) {
            int s;
            cin >> s;
            yard.push_back(make_unique<Coach>(s));
        } else if (t == 2) {
            int s, a, b;
            cin >> s >> a >> b;
            Coach(s).add(a).add(b).show();
            cout << "gone\n";
        } else if (t == 3 || t == 5) {
            int a;
            cin >> a;
            if (yard.empty()) {
                cout << "none\n";
            } else if (t == 3) {
                Coach local = *yard.back();
                local.add(a).show();
                yard.back()->show();
            } else {
                trial(*yard.back(), a);
                yard.back()->show();
            }
        } else if (t == 4) {
            if (yard.empty()) cout << "none\n";
            else yard.pop_back();
        } else if (t == 6) {
            cout << Coach::made() << ' ' << Coach::alive() << '\n';
        } else {
            size_t i;
            cin >> i;
            if (i <= yard.size()) yard.push_back(make_unique<Coach>(*yard[i - 1]));
            else cout << "none\n";
        }
    }
    while (!yard.empty()) yard.pop_back();
    cout << Coach::made() << ' ' << Coach::alive() << '\n';
    return 0;
}
