#include <bits/stdc++.h>
using namespace std;

void pushPlate(vector<long long>& s, long long x) {
    s.push_back(x);
}

// Wrong: no empty check. back() and pop_back() on an empty vector are undefined
// behaviour: it may crash, print garbage, or break the size of the vector.
string popPlate(vector<long long>& s) {
    long long x = s.back();
    s.pop_back();
    return to_string(x);
}

string topPlate(const vector<long long>& s) {
    if (s.empty()) return "EMPTY";
    return to_string(s.back());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<long long> s;
    while (q--) {
        string op;
        cin >> op;
        if (op == "push") {
            long long x;
            cin >> x;
            pushPlate(s, x);
        } else if (op == "pop") {
            cout << popPlate(s) << '\n';
        } else if (op == "top") {
            cout << topPlate(s) << '\n';
        } else {
            cout << s.size() << '\n';
        }
    }
    return 0;
}
