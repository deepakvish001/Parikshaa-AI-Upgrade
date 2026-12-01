#include <bits/stdc++.h>
using namespace std;

// Three parallel stacks, one entry per box (index 0 is the bottom box):
//   wts[i] = the weight of box i, mins[i] = the lightest weight among boxes 0..i,
//   cnts[i] = how many of boxes 0..i have that lightest weight.
vector<int> wts, mins, cnts;

void addBox(int w) {
    int mn, cnt;
    if (wts.empty() || w < mins.back()) { mn = w; cnt = 1; }
    else if (w == mins.back()) { mn = w; cnt = cnts.back() + 1; }
    else { mn = mins.back(); cnt = cnts.back(); }
    wts.push_back(w);
    mins.push_back(mn);
    cnts.push_back(cnt);  // viz: add
}

int sellBox() {
    if (wts.empty()) return -1;  // viz: empty
    mins.pop_back();
    cnts.pop_back();
    int w = wts.back();
    wts.pop_back();  // viz: sell
    return w;
}

// Returns {lightest weight, how many boxes have it}, or {-1, 0} for an empty pile.
pair<int, int> lightest() {
    if (wts.empty()) return {-1, 0};  // viz: empty
    int mn = mins.back(), cnt = cnts.back();  // viz: light
    return {mn, cnt};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    string out;
    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "add") {
            int w;
            cin >> w;
            addBox(w);
        } else if (cmd == "sell") {
            int w = sellBox();
            out += (w == -1) ? string("EMPTY") : to_string(w);
            out += '\n';
        } else {
            pair<int, int> r = lightest();
            out += (r.first == -1) ? string("EMPTY") : to_string(r.first) + " " + to_string(r.second);
            out += '\n';
        }
    }
    cout << out;
    return 0;
}
