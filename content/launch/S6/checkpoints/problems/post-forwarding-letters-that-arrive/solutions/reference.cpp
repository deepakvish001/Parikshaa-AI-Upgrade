#include <bits/stdc++.h>
using namespace std;

// to[i] for i = 1..n. Return {delivered, most forwards}.
pair<int, int> deliveredLetters(int n, const vector<int>& to) {
    vector<vector<int>> back(n + 1);
    for (int i = 1; i <= n; i++) back[to[i]].push_back(i);
    vector<int> order = back[0], forwards(n + 1, 0);
    int longest = 0;
    for (size_t head = 0; head < order.size(); head++) {
        int office = order[head];
        for (int before : back[office]) {
            forwards[before] = forwards[office] + 1;  // viz: back
            longest = std::max(longest, forwards[before]);
            order.push_back(before);
        }
    }
    return {(int)order.size(), longest};
}

int main() {
    int n;
    cin >> n;
    vector<int> to(n + 1, 0);
    for (int i = 1; i <= n; i++) cin >> to[i];
    auto [c, l] = deliveredLetters(n, to);
    cout << c << ' ' << l << '\n';
    return 0;
}
