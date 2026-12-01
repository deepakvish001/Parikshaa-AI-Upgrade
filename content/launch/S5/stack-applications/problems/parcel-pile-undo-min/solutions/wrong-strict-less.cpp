#include <bits/stdc++.h>
using namespace std;

// WRONG: keeps a second stack `low` of minimums, but saves a weight there only when it is strictly
// lighter than the top of `low`. With two parcels of the same lightest weight, popping one of them
// also removes that weight from `low`, and '?' then answers too high (or EMPTY).
vector<int> pile, low;
vector<pair<char, int>> hist;

void putOnTop(int w) {
    pile.push_back(w);
    if (low.empty() || w < low.back()) low.push_back(w);  // BUG: should be <=
}

void takeTop() {
    int w = pile.back();
    pile.pop_back();
    if (!low.empty() && w == low.back()) low.pop_back();
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out, c;
    while (q--) {
        cin >> c;
        if (c == "+") {
            int w;
            cin >> w;
            putOnTop(w);
            hist.push_back({'+', w});
        } else if (c == "-") {
            if (pile.empty()) continue;
            int w = pile.back();
            takeTop();
            hist.push_back({'-', w});
        } else if (c == "u") {
            if (hist.empty()) continue;
            auto [kind, w] = hist.back();
            hist.pop_back();
            if (kind == '+') takeTop();
            else putOnTop(w);
        } else {
            out += pile.empty() ? string("EMPTY") : (low.empty() ? string("EMPTY") : to_string(low.back()));
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
