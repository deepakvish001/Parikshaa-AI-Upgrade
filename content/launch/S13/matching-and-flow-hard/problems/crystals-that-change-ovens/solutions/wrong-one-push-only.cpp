#include <bits/stdc++.h>
using namespace std;

// events: {1, s, c1, ..., cm} or {2, j}. Return the smallest price after each event.
vector<long long> ovenCosts(int m, vector<int> places, const vector<vector<long long>>& events) {
    const long long BASE = 1LL << 30, FAR = 4e18;
    int spots = m + 1;  // spot 0 is the shelf
    vector<int> room(1, 1 << 30);
    for (int p : places) room.push_back(p);
    vector<vector<long long>> prices;
    vector<int> at;
    typedef priority_queue<long long, vector<long long>, greater<long long>> Heap;
    vector<vector<Heap>> heaps(spots, vector<Heap>(spots));
    long long total = 0;
    vector<long long> answer;
    for (const auto& event : events) {
        vector<vector<long long>> w(spots, vector<long long>(spots, FAR));
        vector<vector<int>> mover(spots, vector<int>(spots, -1));
        for (int x = 0; x < spots; x++)
            for (int y = 0; y < spots; y++) {
                Heap& h = heaps[x][y];
                while (!h.empty() && at[h.top() & 32767] != x) h.pop();
                if (h.empty()) continue;
                w[x][y] = (h.top() >> 15) - BASE;
                mover[x][y] = h.top() & 32767;
            }
        int who = -1;
        vector<long long> dist(spots, 0);
        if (event[0] == 1) {
            who = at.size();
            dist.assign(event.begin() + 1, event.end());
            prices.push_back(dist);
            at.push_back(-1);
        } else {
            room[event[1]]++;
        }
        vector<int> from(spots, -1);
        const vector<long long> first = dist;
        bool changed = true;
        while (changed) {
            changed = false;
            for (int x = 0; x < spots; x++)
                for (int y = 0; y < spots; y++)
                    if (mover[x][y] >= 0 && first[x] + w[x][y] < dist[y]) {
                        dist[y] = first[x] + w[x][y];
                        from[y] = x;
                    }
        vector<int> step = from;
        int goal = who >= 0 ? 0 : event[1];
        if (who >= 0)
            for (int x = 1; x < spots; x++)
                if (room[x] > 0 && dist[x] < dist[goal]) goal = x;
        fill(from.begin(), from.end(), -1);
        from[goal] = step[goal];
        }
        int target = 0;
        if (who >= 0) {
            for (int x = 1; x < spots; x++)
                if (room[x] > 0 && dist[x] < dist[target]) target = x;
        } else {
            target = event[1];
        }
        total += dist[target];  // viz: event
        vector<pair<int, int>> moves;
        int y = target;
        while (from[y] >= 0) {
            moves.push_back({mover[from[y]][y], y});
            y = from[y];
        }
        room[target]--;
        if (who >= 0) moves.push_back({who, y});
        else room[y]++;
        for (auto [c, spot] : moves) {
            at[c] = spot;
            for (int z = 0; z < spots; z++)
                if (z != spot) heaps[spot][z].push(((prices[c][z] - prices[c][spot] + BASE) << 15) + c);
        }
        answer.push_back(total);
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, q;
    cin >> m >> q;
    vector<int> places(m);
    for (int& p : places) cin >> p;
    vector<vector<long long>> events(q);
    for (auto& event : events) {
        long long kind;
        cin >> kind;
        event.assign(kind == 1 ? m + 2 : 2, kind);
        for (size_t i = 1; i < event.size(); i++) cin >> event[i];
    }
    for (long long x : ovenCosts(m, places, events)) cout << x << '\n';
    return 0;
}
