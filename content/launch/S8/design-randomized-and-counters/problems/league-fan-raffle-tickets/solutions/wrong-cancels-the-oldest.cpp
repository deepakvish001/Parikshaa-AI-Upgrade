#include <bits/stdc++.h>
using namespace std;

class FanRaffle {
    vector<pair<int, int>> row;  // owner, depth in the owner's list of places
    unordered_map<int, vector<int>> places;

public:
    FanRaffle() {}
    int buy(int fan) {
        vector<int>& mine = places[fan];
        row.push_back({fan, (int)mine.size()});
        mine.push_back((int)row.size() - 1);
        return mine.size();  // viz: buy
    }
    int refund(int fan) {
        vector<int>& mine = places[fan];
        if (mine.empty()) return 0;
        int p = mine.front();
        mine.erase(mine.begin());
        pair<int, int> end = row.back();
        row.pop_back();
        if (p < (int)row.size()) {
            row[p] = end;
            places[end.first][end.second] = p;
        }
        return 1;  // viz: refund
    }
    int draw(int r) {
        return row.empty() ? -1 : row[r % row.size()].first;  // viz: draw
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    FanRaffle raffle;
    while (q--) {
        char kind;
        int x;
        cin >> kind >> x;
        cout << (kind == 'B' ? raffle.buy(x) : kind == 'F' ? raffle.refund(x) : raffle.draw(x)) << '\n';
    }
    return 0;
}
