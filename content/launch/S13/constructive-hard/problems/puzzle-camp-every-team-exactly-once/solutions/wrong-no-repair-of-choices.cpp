#include <bits/stdc++.h>
using namespace std;

long long choose(int n, int k) {
    if (k < 0 || k > n) return 0;
    long long ways = 1;
    for (int i = 1; i <= k; i++) ways = min(ways * (n - k + i) / i, 1000000000LL);
    return ways;
}

// firstDay holds n children, team after team. Return the other days in the same form.
vector<vector<int>> campPlan(int n, int k, const vector<int>& firstDay) {
    int groups = n / k, days = choose(n - 1, k - 1);
    vector<vector<int>> kind(days, vector<int>(groups, 0));  // which half team stands at each place of a day
    vector<vector<vector<int>>> teams(days, vector<vector<int>>(groups));
    vector<int> size = {0};  // size[s] = children in half team s
    for (int child = 0; child < n; child++) {
        int m = size.size();
        vector<int> room(m, 0), pick(days, -1), came(m), mark(m, -1);
        for (int s = 0; s < m; s++) if (size[s] < k) room[s] = choose(n - child - 1, k - 1 - size[s]);
        vector<vector<int>> taken(m);
        for (int d = 0; d < days; d++) {
            int best = -1, spare = 0;
            for (int s : kind[d]) {
                int open = room[s] - (int)taken[s].size();
                if (open > spare) best = s, spare = open;
            }
            pick[d] = best;
            if (best >= 0) taken[best].push_back(d);
        }
        for (int start = 0; start < days; start++) {
            if (pick[start] >= 0) continue;
            vector<int> queue = {start};
            int freeTeam = -1;
            for (size_t i = 0; i < queue.size() && freeTeam < 0; i++) {
                for (int s : kind[queue[i]]) {
                    if (mark[s] == start || room[s] == 0) continue;
                    mark[s] = start;
                    came[s] = queue[i];
                    if ((int)taken[s].size() < room[s]) {
                        freeTeam = s;
                        break;
                    }
                    queue.insert(queue.end(), taken[s].begin(), taken[s].end());
                }
            }
            if (freeTeam < 0 || queue.size() > 1) {
                pick[start] = *min_element(kind[start].begin(), kind[start].end(),
                                           [&](int a, int b) { return size[a] < size[b]; });
                continue;
            }
            while (freeTeam >= 0) {
                int d = came[freeTeam], old = pick[d];
                pick[d] = freeTeam;
                taken[freeTeam].push_back(d);
                if (old >= 0) taken[old].erase(find(taken[old].begin(), taken[old].end(), d));
                freeTeam = old;
            }
        }
        vector<int> grown(m, -1);
        for (int d = 0; d < days; d++) {
            int s = pick[d];
            if (grown[s] < 0) {
                grown[s] = size.size();
                size.push_back(size[s] + 1);  // viz: join
            }
            int place = find(kind[d].begin(), kind[d].end(), s) - kind[d].begin();
            kind[d][place] = grown[s];
            teams[d][place].push_back(child);
        }
    }
    vector<int> name(n);
    int at = 0;
    for (auto& t : teams[0]) for (int c : t) name[c] = firstDay[at++];
    vector<vector<int>> plan;
    for (int d = 1; d < days; d++) {
        plan.push_back({});
        for (auto& t : teams[d]) for (int c : t) plan.back().push_back(name[c]);
    }
    return plan;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    vector<int> firstDay(n);
    for (int& c : firstDay) cin >> c;
    vector<vector<int>> plan = campPlan(n, k, firstDay);
    string out = to_string(plan.size()) + "\n";
    for (auto& day : plan) {
        for (int c : day) out += to_string(c) + " ";
        out += "\n";
    }
    cout << out;
    return 0;
}
