#include <bits/stdc++.h>
using namespace std;

// Wrong: keeps ONE lightest weight and ONE count for the whole pile, not one per box.
// When the last box of the lightest weight is sold, it cannot know the next lightest
// weight, so it keeps reporting the old one (with a count of 0 or less).
int main() {
    int q;
    cin >> q;
    vector<int> pile;
    int curMin = INT_MAX, cnt = 0;
    while (q--) {
        string cmd;
        cin >> cmd;
        if (cmd == "add") {
            int w;
            cin >> w;
            pile.push_back(w);
            if (w < curMin) { curMin = w; cnt = 1; }
            else if (w == curMin) cnt++;
        } else if (cmd == "sell") {
            if (pile.empty()) { cout << "EMPTY\n"; continue; }
            int w = pile.back();
            pile.pop_back();
            if (w == curMin) cnt--;
            if (pile.empty()) { curMin = INT_MAX; cnt = 0; }
            cout << w << '\n';
        } else {
            if (pile.empty()) cout << "EMPTY\n";
            else cout << curMin << ' ' << cnt << '\n';
        }
    }
    return 0;
}
