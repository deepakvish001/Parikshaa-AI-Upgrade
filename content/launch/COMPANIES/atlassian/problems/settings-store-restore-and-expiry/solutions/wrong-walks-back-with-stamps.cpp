#include <bits/stdc++.h>
using namespace std;

struct Command {
    string name;
    int a, b, c;
};

// commands[i] is command i + 1. Return the printed answers.
vector<string> runStore(const vector<Command>& commands) {
    int q = commands.size();
    vector<int> parent(q + 1, 0), seen(100001, 0);
    vector<string> out;
    for (int i = 1; i <= q; i++) {
        const Command& ask = commands[i - 1];
        parent[i] = ask.name == "RESTORE" ? ask.a : i - 1;
        if (ask.name == "GET") {
            string answer = "NONE";
            for (int s = i; s > 0; s = parent[s]) {
                const Command& c = commands[s - 1];
                if (c.name[0] == 'S' && c.a == ask.a) {
                    if (s + c.c > i) answer = to_string(c.b);
                    break;
                }
            }
            out.push_back(answer);
        } else if (ask.name == "COUNT") {
            int alive = 0;
            for (int s = i; s > 0; s = parent[s]) {
                const Command& c = commands[s - 1];
                if (c.name[0] == 'S' && seen[c.a] != i) {
                    seen[c.a] = i;
                    if (s + c.c > i) alive++;
                }
            }
            out.push_back(to_string(alive));
        }
    }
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
