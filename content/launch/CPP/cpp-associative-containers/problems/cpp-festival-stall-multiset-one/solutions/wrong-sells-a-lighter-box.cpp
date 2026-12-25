#include <iostream>
#include <set>
using namespace std;

bool sellOne(multiset<int>& stall, int w) {
    auto it = stall.upper_bound(w);
    if (it == stall.begin()) return false;
    --it;
    stall.erase(it);
    return true;
}

int main() {
    int q;
    cin >> q;
    multiset<int> stall;
    while (q--) {
        int kind, w;
        cin >> kind >> w;
        if (kind == 1) {
            stall.insert(w);
            cout << stall.size() << '\n';
        } else {
            bool sold = sellOne(stall, w);
            cout << (sold ? "yes" : "no") << ' ' << stall.size() << ' ' << stall.count(w) << '\n';
        }
    }
    return 0;
}
