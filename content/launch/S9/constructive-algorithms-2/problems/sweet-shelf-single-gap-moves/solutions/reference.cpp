#include <bits/stdc++.h>
using namespace std;

// shelf[i] is the box in place i (1-based, 0 = empty). Return the places to pick from, in order.
vector<int> tidyShelf(int n, vector<int> shelf) {
    vector<int> pos(n), moves;
    for (int i = 1; i <= n; i++) pos[shelf[i]] = i;
    int gap = pos[0];
    auto take = [&](int place) {
        int box = shelf[place];
        moves.push_back(place);
        shelf[gap] = box;
        pos[box] = gap;
        shelf[place] = 0;
        gap = place;
    };
    while (gap != n) take(pos[gap]);  // viz: home
    for (int i = 1; i < n; i++) {
        if (shelf[i] != i) {
            take(i);  // viz: park
            while (gap != n) take(pos[gap]);  // viz: chain
        }
    }
    return moves;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> shelf(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> shelf[i];
    vector<int> moves = tidyShelf(n, shelf);
    cout << moves.size() << '\n';
    for (size_t i = 0; i < moves.size(); i++) cout << moves[i] << (i + 1 < moves.size() ? ' ' : '\n');
    return 0;
}
