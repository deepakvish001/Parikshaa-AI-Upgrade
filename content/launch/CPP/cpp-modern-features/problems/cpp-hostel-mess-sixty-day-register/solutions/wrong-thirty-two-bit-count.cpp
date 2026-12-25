#include <algorithm>
#include <bitset>
#include <iostream>
#include <string>
#include <vector>
using namespace std;

class Register {
    vector<bitset<60>> ate;

public:
    Register(int n) : ate(n + 1) {}
    void mark(int s, int day) { ate[s].set(day - 1); }
    void unmark(int s, int day) { ate[s].reset(day - 1); }
    void flip(int s) { ate[s].flip(); }
    int days(int s) const { return bitset<32>(ate[s].to_ullong()).count(); }
    int both(int a, int b) const { return (ate[a] & ate[b]).count(); }
    int nobody() const {
        bitset<60> any;
        for (const auto& row : ate) any |= row;
        return 60 - any.count();
    }
    bool full(int s) const { return ate[s].all(); }
    string show(int s) const {
        string text = ate[s].to_string();
        reverse(text.begin(), text.end());
        return text;
    }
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
