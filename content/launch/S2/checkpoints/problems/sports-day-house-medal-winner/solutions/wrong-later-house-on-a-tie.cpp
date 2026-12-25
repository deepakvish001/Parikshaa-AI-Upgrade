#include <bits/stdc++.h>
using namespace std;

struct House {
    string name;
    int gold, silver, bronze;
};

bool better(const House& a, const House& b) {
    if (a.gold != b.gold) return a.gold > b.gold;
    if (a.silver != b.silver) return a.silver > b.silver;
    return a.bronze >= b.bronze;
}

string winningHouse(const vector<House>& houses) {
    int best = 0;
    for (int i = 1; i < (int)houses.size(); i++) {
        if (better(houses[i], houses[best])) best = i;  // viz: house
    }
    return houses[best].name;
}

int main() {
    int n;
    cin >> n;
    vector<House> houses(n);
    for (House& h : houses) cin >> h.name >> h.gold >> h.silver >> h.bronze;
    cout << winningHouse(houses) << '\n';
    return 0;
}
