#include <bits/stdc++.h>
using namespace std;

struct Command {
    string name;
    int a, b, c;
};

// commands[i] is command i + 1. Return the printed answers.
vector<string> runStore(const vector<Command>& commands) {
    int q = commands.size();
    vector<int> first(q + 1, 0), nxt(q + 1, 0), fen(q + 2, 0);
    for (int i = q; i >= 1; i--) {
        int p = commands[i - 1].name == "RESTORE" ? commands[i - 1].a : i - 1;
        nxt[i] = first[p];
        first[p] = i;
    }
    unordered_map<int, pair<int, int>> store;
    vector<pair<int, int>> old(q + 1, {0, 0});
    vector<string> answers(q + 1);
    vector<int> depth(q + 1, 0);
    for (int i = 1; i <= q; i++) depth[i] = depth[commands[i - 1].name == "RESTORE" ? commands[i - 1].a : i - 1] + 1;
    auto add = [&](int at, int d) {
        for (; at <= q + 1; at += at & -at) fen[at] += d;
    };
    vector<int> stack = {0};
    while (!stack.empty()) {
        int node = stack.back();
        stack.pop_back();
        if (node < 0) {
            node = -node;
            int key = commands[node - 1].a;
            add(store[key].second, -1);
            if (old[node].second == 0) store.erase(key);
            else {
                store[key] = old[node];
                add(old[node].second, 1);
            }
            continue;
        }
        if (node > 0) {
            const Command& cmd = commands[node - 1];
            auto it = store.find(cmd.a);
            if (cmd.name == "SET") {
                if (it != store.end()) {
                    old[node] = it->second;
                    add(it->second.second, -1);
                }
                int until = min(depth[node] + cmd.c, q + 1);
                store[cmd.a] = {cmd.b, until};
                add(until, 1);  // viz: set
                stack.push_back(-node);
            } else if (cmd.name == "GET") {
                answers[node] = it != store.end() && it->second.second > depth[node] ? to_string(it->second.first) : "NONE";  // viz: get
            } else if (cmd.name == "COUNT") {
                int gone = 0;
                for (int at = depth[node]; at > 0; at &= at - 1) gone += fen[at];
                answers[node] = to_string((int)store.size() - gone);  // viz: count
            }
        }
        for (int child = first[node]; child; child = nxt[child]) stack.push_back(child);
    }
    vector<string> out;
    for (auto& s : answers)
        if (!s.empty()) out.push_back(s);
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<Command> commands(q);
    for (auto& c : commands) {
        cin >> c.name;
        c.a = c.b = c.c = 0;
        if (c.name == "SET") cin >> c.a >> c.b >> c.c;
        else if (c.name != "COUNT") cin >> c.a;
    }
    for (const auto& s : runStore(commands)) cout << s << '\n';
    return 0;
}
