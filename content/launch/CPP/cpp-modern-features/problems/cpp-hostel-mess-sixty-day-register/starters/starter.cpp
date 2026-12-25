#include <algorithm>
#include <bitset>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Write the class Register here.
class Register {
public:
    Register(int n) {}
    void mark(int s, int day) {}
    void unmark(int s, int day) {}
    void flip(int s) {}
    int days(int s) const { return 0; }
    int both(int a, int b) const { return 0; }
    int nobody() const { return 0; }
    bool full(int s) const { return false; }
    string show(int s) const { return ""; }
};

int main() {
    int n, q;
    cin >> n >> q;
    Register reg(n);
    while (q--) {
        string c;
        cin >> c;
        if (c == "nobody") {
            cout << reg.nobody() << '\n';
            continue;
        }
        int s, x;
        cin >> s;
        if (c == "mark") {
            cin >> x;
            reg.mark(s, x);
        } else if (c == "unmark") {
            cin >> x;
            reg.unmark(s, x);
        } else if (c == "both") {
            cin >> x;
            cout << reg.both(s, x) << '\n';
        } else if (c == "flip") {
            reg.flip(s);
        } else if (c == "days") {
            cout << reg.days(s) << '\n';
        } else if (c == "full") {
            cout << (reg.full(s) ? "yes" : "no") << '\n';
        } else {
            cout << reg.show(s) << '\n';
        }
    }
    long long total = 0;
    for (int s = 1; s <= n; s++) total += reg.days(s);
    cout << "eaten " << total << '\n';
}
