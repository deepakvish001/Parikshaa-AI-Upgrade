#include <bits/stdc++.h>
using namespace std;

struct Command {
    int kind, crane;
    long long x;
};

vector<long long> railCranes(long long g, long long length, const vector<long long>& positions, const vector<Command>& commands) {
    int n = positions.size();
    long long top = length - (long long)(n - 1) * g;
    map<int, long long> runs;
    for (int i = 0; i < n; i++) runs[i] = positions[i] - (long long)i * g;
    vector<long long> tree(n + 1, 0);
    auto add = [&](int at, long long amount) {
        for (at++; at <= n; at += at & -at) tree[at] += amount;
    };
    auto addRange = [&](int a, int z, long long amount) {
        add(a, amount);
        add(z, -amount);
    };
    vector<long long> answers;
    for (const Command& c : commands) {
        int i = c.crane - 1;
        if (c.kind == 2) {
            long long total = 0;
            for (int at = i + 1; at > 0; at &= at - 1) total += tree[at];
            answers.push_back(total);  // viz: report
            continue;
        }
        long long y = max(min(c.x, length), 0LL) - (long long)i * g;
        auto it = prev(runs.upper_bound(i));
        long long old = it->second;
        if (y > old) {
            auto next = std::next(it);
            int a = i;
            long long have = old;
            while (true) {
                int z = next == runs.end() ? n : next->first;
                addRange(a, z, y - have);  // viz: push
                if (z == n || next->second >= y) break;
                a = z;
                have = next->second;
                next = runs.erase(next);
            }
            runs[i] = y;
        } else if (y < old) {
            int z = i + 1;
            if (z < n && !runs.count(z)) runs[z] = old;
            it = prev(runs.upper_bound(i));
            while (true) {
                if (it->second <= y) break;
                int start = it->first;
                addRange(start, z, it->second - y);  // viz: pull
                z = start;
                if (it == runs.begin()) {
                    runs.erase(it);
                    break;
                }
                auto before = prev(it);
                runs.erase(it);
                it = before;
            }
            runs[z] = y;
        }
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    long long g, length;
    cin >> n >> q >> g >> length;
    vector<long long> positions(n);
    for (auto& p : positions) cin >> p;
    vector<Command> commands(q);
    for (auto& c : commands) {
        cin >> c.kind >> c.crane;
        c.x = 0;
        if (c.kind == 1) cin >> c.x;
    }
    for (long long value : railCranes(g, length, positions, commands)) cout << value << '\n';
    return 0;
}
