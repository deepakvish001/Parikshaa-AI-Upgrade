#include <bits/stdc++.h>
using namespace std;

struct Message {
    string word;
    int t, m;
};

// Return the trains shown by every "board" message.
vector<vector<int>> lateBoard(const vector<Message>& messages) {
    unordered_map<int, int> late;
    set<pair<int, int>> order;
    vector<vector<int>> boards;
    for (const Message& msg : messages) {
        if (msg.word == "board") {
            vector<int> shown;
            for (auto it = order.begin(); it != order.end() && shown.size() < 3; ++it)
                shown.push_back(it->second);
            boards.push_back(shown);  // viz: show
            continue;
        }
        int total = msg.m;
        auto old = late.find(msg.t);
        if (old != late.end()) {
            order.erase({-old->second, msg.t});
            total += old->second;
            late.erase(old);
        }
        if (msg.word == "delay") {
            late[msg.t] = total;
            order.insert({-total, msg.t});  // viz: place
        }
    }
    return boards;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<Message> messages(q);
    for (Message& msg : messages) {
        cin >> msg.word;
        msg.t = msg.m = 0;
        if (msg.word != "board") cin >> msg.t;
        if (msg.word == "delay") cin >> msg.m;
    }
    for (const auto& shown : lateBoard(messages)) {
        if (shown.empty()) cout << -1;
        for (int train : shown) cout << train << ' ';
        cout << '\n';
    }
    return 0;
}
