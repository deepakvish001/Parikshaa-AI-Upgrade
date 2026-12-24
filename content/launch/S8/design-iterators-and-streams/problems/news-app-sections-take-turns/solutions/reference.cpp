#include <bits/stdc++.h>
using namespace std;

struct HomeFeed {
    vector<vector<int>> lists;
    vector<int> at;
    vector<bool> muted;
    deque<int> turns;
    HomeFeed(const vector<vector<int>>& given) : lists(given), at(given.size(), 0), muted(given.size(), false) {
        for (int i = 0; i < (int)lists.size(); i++)
            if (!lists[i].empty()) turns.push_back(i);
    }
    int next() {
        while (!turns.empty()) {
            int i = turns.front();
            turns.pop_front();
            if (muted[i]) continue;
            int story = lists[i][at[i]++];
            if (at[i] < (int)lists[i].size()) turns.push_back(i);
            return story;  // viz: show
        }
        return -1;
    }
    int mute(int s) {
        int i = s - 1;
        if (muted[i]) return 0;
        muted[i] = true;
        return (int)lists[i].size() - at[i];  // viz: hush
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<vector<int>> lists(k);
    for (auto& list : lists) {
        int m;
        cin >> m;
        list.resize(m);
        for (int& x : list) cin >> x;
    }
    HomeFeed feed(lists);
    while (q--) {
        string op;
        cin >> op;
        if (op == "mute") {
            int s;
            cin >> s;
            cout << feed.mute(s) << '\n';
        } else {
            cout << feed.next() << '\n';
        }
    }
    return 0;
}
