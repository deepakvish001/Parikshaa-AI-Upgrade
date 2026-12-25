#include <bits/stdc++.h>
using namespace std;

// Student who[i] now wants dish[i] (0 takes the vote back). Return the leader after each message.
vector<int> voteLeaders(int n, int d, const vector<int>& who, const vector<int>& dish) {
    vector<int> vote(n + 1, 0), total(d + 1, 0), stamp(d + 1, 0), answer;
    set<tuple<int, int, int>> board;
    int clock = 0;
    auto move = [&](int x, int step) {
        if (total[x]) board.erase({-total[x], stamp[x], x});
        total[x] += step;
        stamp[x] = ++clock;
        if (total[x]) board.insert({-total[x], stamp[x], x});
    };
    for (size_t i = 0; i < who.size(); i++) {
        int old = vote[who[i]];
        if (old != dish[i]) {
            if (old) move(old, -1);
            if (dish[i]) move(dish[i], 1);
            vote[who[i]] = dish[i];
        }
        answer.push_back(board.empty() ? 0 : get<2>(*board.begin()));  // viz: ask
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, d, q;
    cin >> n >> d >> q;
    vector<int> who(q), dish(q);
    for (int i = 0; i < q; i++) cin >> who[i] >> dish[i];
    for (int x : voteLeaders(n, d, who, dish)) cout << x << '\n';
    return 0;
}
