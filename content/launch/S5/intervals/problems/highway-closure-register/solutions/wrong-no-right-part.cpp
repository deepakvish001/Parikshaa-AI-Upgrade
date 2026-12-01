#include <bits/stdc++.h>
using namespace std;

// Wrong: when an open cuts a closed stretch, it keeps only the part on the LEFT of the
// opened road. If the opened road lies inside one closed stretch, the right part is lost.

// The closed road is an ordered map start -> end of disjoint stretches. Closed stretches
// that touch are always joined, so no two kept stretches overlap or touch.
static map<int, int> blocks;
static long long total = 0;

void closeRoad(int l, int r) {
    // join every stretch with start <= r and end >= l (touching joins)
    auto it = blocks.upper_bound(r);
    while (it != blocks.begin()) {
        auto p = prev(it);
        if (p->second < l) break;
        l = std::min(l, p->first);
        r = std::max(r, p->second);
        total -= p->second - p->first;
        it = blocks.erase(p);
    }
    blocks[l] = r;
    total += r - l;
}

void openRoad(int l, int r) {
    // cut every stretch with start < r and end > l (a stretch that only touches is not hit)
    int keepL = -1, keepR = -1, keepLs = 0, keepRe = 0;
    auto it = blocks.lower_bound(r);
    while (it != blocks.begin()) {
        auto p = prev(it);
        if (p->second <= l) break;
        if (p->first < l) { keepL = 1; keepLs = p->first; }      // sticks out on the left
        if (p->second > r) { keepR = 1; keepRe = p->second; }    // sticks out on the right
        total -= p->second - p->first;
        it = blocks.erase(p);
    }
    if (keepL == 1) { blocks[keepLs] = l; total += l - keepLs; }
}

// Returns one output line per operation.
vector<string> closureRegister(const vector<tuple<char, int, int>>& ops) {
    blocks.clear();
    total = 0;
    vector<string> out;
    for (size_t k = 0; k < ops.size(); k++) {
        auto [kind, a, b] = ops[k];
        string line;
        if (kind == 'C') {
            closeRoad(a, b);
            line = to_string(blocks.size()) + " " + to_string(total);
        } else if (kind == 'O') {
            openRoad(a, b);
            line = to_string(blocks.size()) + " " + to_string(total);
        } else {
            auto it = blocks.upper_bound(a);  // the first stretch that starts after p
            if (it != blocks.begin() && prev(it)->second > a)
                line = to_string(prev(it)->first) + " " + to_string(prev(it)->second);
            else
                line = "-1";
        }
        int count = blocks.size();
        out.push_back(line);
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<tuple<char, int, int>> ops;
    for (int k = 0; k < q; k++) {
        char c;
        int a, b = 0;
        cin >> c >> a;
        if (c != 'Q') cin >> b;
        ops.push_back({c, a, b});
    }
    string all;
    for (auto& s : closureRegister(ops)) {
        all += s;
        all += '\n';
    }
    cout << all;
    return 0;
}
