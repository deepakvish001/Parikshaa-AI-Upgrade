#include <bits/stdc++.h>
using namespace std;

// Bug: the line is a vector with the front at index 0. The turn is a cheap flag, but every
// take from the front is erase(begin()) and every add at the front is insert(begin()): each one
// moves every parcel in the line by 1 place.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> line(n);
    for (int& v : line) cin >> v;
    int flip = 0;
    string out, cmd;
    for (int i = 0; i < q; i++) {
        cin >> cmd;
        if (cmd == "in" || cmd == "urgent") {
            int x;
            cin >> x;
            if ((cmd == "in") == (flip == 0)) line.push_back(x);
            else line.insert(line.begin(), x);
        } else if (cmd == "turn") {
            flip = 1 - flip;
        } else if (line.empty()) {
            out += "EMPTY\n";
        } else if ((cmd == "ship") == (flip == 0)) {
            out += to_string(line.front()) + '\n';
            line.erase(line.begin());
        } else {
            out += to_string(line.back()) + '\n';
            line.pop_back();
        }
    }
    if (line.empty()) {
        out += "EMPTY\n";
    } else {
        if (flip) reverse(line.begin(), line.end());
        for (size_t k = 0; k < line.size(); k++) {
            if (k) out += ' ';
            out += to_string(line[k]);
        }
        out += '\n';
    }
    cout << out;
    return 0;
}
