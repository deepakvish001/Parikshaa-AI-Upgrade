#include <bits/stdc++.h>
using namespace std;

class SongQueue {
    unordered_map<int, int> waiting;
    unordered_map<int, vector<int>> piles;
    int top = 0;

public:
    int request(int song) {
        int c = ++waiting[song];
        piles[c].push_back(song);
        top = std::max(top, c);  // viz: req
        return c;
    }
    int playNext() {
        if (top == 0) return -1;
        int song = piles[top].front();
        piles[top].erase(piles[top].begin());
        waiting[song]--;
        if (piles[top].empty()) top--;
        return song;  // viz: play
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    SongQueue queue;
    while (q--) {
        char op;
        cin >> op;
        if (op == 'R') {
            int song;
            cin >> song;
            cout << queue.request(song) << '\n';
        } else {
            cout << queue.playNext() << '\n';
        }
    }
    return 0;
}
