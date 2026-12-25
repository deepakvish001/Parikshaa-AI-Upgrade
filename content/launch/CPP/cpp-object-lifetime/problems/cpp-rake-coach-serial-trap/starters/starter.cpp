#include <iostream>
#include <memory>
#include <vector>
using namespace std;

// Write the class Coach here.
class Coach {
public:
    Coach(int seats) {}
    Coach& add(int k) { return *this; }
    void show() const {}
    static int made() { return 0; }
    static int alive() { return 0; }
};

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
