#include <bits/stdc++.h>
using namespace std;

// Each batch: stop here first, then every level in the current direction (nearest first),
// then turn round once and take the rest. The direction is kept from batch to batch.
// The distance can pass 2^31, so it is a long long.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long pos;
    int b;
    cin >> pos >> b;
    int direction = 1;  // +1 up, -1 down
    long long dist = 0;
    vector<long long> stops;
    for (int i = 0; i < b; i++) {
        int k;
        cin >> k;
        vector<long long> levels(k);
        for (auto &v : levels) cin >> v;
        sort(levels.begin(), levels.end());
        levels.erase(unique(levels.begin(), levels.end()), levels.end());
        vector<long long> here, above, below;
        for (long long v : levels) {
            if (v == pos) here.push_back(v);
            else if (v > pos) above.push_back(v);
        }
        for (int j = (int)levels.size() - 1; j >= 0; j--)
            if (levels[j] < pos) below.push_back(levels[j]);
        vector<long long> order = here;
        auto add = [&](const vector<long long> &part) { order.insert(order.end(), part.begin(), part.end()); };
        if (direction == 1) { add(above); add(below); }
        else { add(below); add(above); }
        for (long long v : order) {
            if ((v - pos) * direction < 0) {
                direction = -direction;                                        // viz: turn
            }
            dist += llabs(v - pos);
            pos = v;
            stops.push_back(v);                                                // viz: stop
        }
    }
    string out = to_string(dist) + "\n";
    for (size_t i = 0; i < stops.size(); i++) {
        if (i) out += ' ';
        out += to_string(stops[i]);
    }
    out += '\n';
    cout << out;
    return 0;
}
