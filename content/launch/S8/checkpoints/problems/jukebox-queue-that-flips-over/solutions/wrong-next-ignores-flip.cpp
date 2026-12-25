#include <bits/stdc++.h>
using namespace std;

// A command is {word, x}; x is 0 for FLIP and PLAY.
vector<int> jukebox(const vector<pair<string, int>>& commands) {
    deque<int> songs;
    bool flipped = false;
    vector<int> out;
    for (const auto& command : commands) {
        const string& kind = command.first;
        if (kind == "FLIP") {  // viz: cmd
            flipped = !flipped;
        } else if (kind == "PLAY") {
            if (songs.empty()) {
                out.push_back(-1);
            } else if (flipped) {
                out.push_back(songs.back());
                songs.pop_back();
            } else {
                out.push_back(songs.front());
                songs.pop_front();
            }
        } else if (kind == "ADD" && !flipped) {
            songs.push_back(command.second);
        } else if (kind == "ADD") {
            songs.push_back(command.second);
        } else {
            songs.push_front(command.second);
        }
    }
    out.push_back(songs.size());
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<pair<string, int>> commands(q);
    for (auto& c : commands) {
        cin >> c.first;
        if (c.first == "ADD" || c.first == "NEXT") cin >> c.second;
    }
    for (int v : jukebox(commands)) cout << v << '\n';
    return 0;
}
