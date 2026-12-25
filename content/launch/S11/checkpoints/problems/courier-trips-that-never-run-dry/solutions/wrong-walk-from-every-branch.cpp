#include <bits/stdc++.h>
using namespace std;

static vector<vector<pair<int, int>>> road;
static vector<int> gone, subSize, up_;

int findCentroid(int start) {
    vector<int> order{start};
    up_[start] = 0;
    for (size_t i = 0; i < order.size(); i++) {
        int x = order[i];
        for (auto& [y, w] : road[x])
            if (y != up_[x] && !gone[y]) {
                up_[y] = x;
                order.push_back(y);
            }
    }
    for (int x : order) subSize[x] = 1;
    for (int i = (int)order.size() - 1; i >= 0; i--) {
        int x = order[i];
        if (2 * subSize[x] >= (int)order.size()) return x;
        subSize[up_[x]] += subSize[x];
    }
    return start;
}

long long pairsThatMeet(vector<long long>& have, vector<long long>& need) {
    sort(have.begin(), have.end());
    sort(need.begin(), need.end());
    long long total = 0;
    size_t at = 0;
    for (long long money : have) {
        while (at < need.size() && need[at] <= money) at++;
        total += at;
    }
    return total;
}

struct Walk {
    int node, parent;
    long long total, toC, fromC;
};

// road i joins u[i] and v[i] with money effect w[i]. Return the number of possible ordered trips.
long long countTrips(int n, long long K, const vector<int>& u, const vector<int>& v, const vector<int>& w) {
    road.assign(n + 1, {});
    gone.assign(n + 1, 0);
    subSize.assign(n + 1, 0);
    up_.assign(n + 1, 0);
    for (size_t i = 0; i < u.size(); i++) {
        road[u[i]].push_back({v[i], w[i]});
        road[v[i]].push_back({u[i], w[i]});
    }
    {
        long long total = 0;
        vector<Walk> stack;
        for (int a = 1; a <= n; a++) {
            stack.push_back({a, 0, K, 0, 0});
            while (!stack.empty()) {
                Walk now = stack.back();
                stack.pop_back();
                for (auto& [y, step] : road[now.node])
                    if (y != now.parent && now.total + step >= 0) {
                        total++;
                        stack.push_back({y, now.node, now.total + step, 0, 0});
                    }
            }
        }
        return total;
    }
    long long answer = 0;
    vector<int> waiting{1};
    while (!waiting.empty()) {
        int c = findCentroid(waiting.back());
        waiting.pop_back();
        gone[c] = 1;
        vector<long long> allHave{K}, allNeed{0};
        for (auto& [first, weight] : road[c]) {
            if (gone[first]) continue;
            waiting.push_back(first);
            vector<long long> have, need;
            long long start = max(0LL, -(long long)weight);
            vector<Walk> stack{{first, c, weight, start, start}};
            while (!stack.empty()) {
                Walk now = stack.back();
                stack.pop_back();
                if (now.toC <= K) have.push_back(K + now.total);
                need.push_back(now.fromC);
                for (auto& [y, step] : road[now.node])
                    if (y != now.parent && !gone[y]) {
                        long long s = now.total + step;
                        stack.push_back({y, now.node, s, max(0LL, now.toC - step), max(now.fromC, -s)});
                    }
            }
            allHave.insert(allHave.end(), have.begin(), have.end());
            allNeed.insert(allNeed.end(), need.begin(), need.end());
            answer -= pairsThatMeet(have, need);
        }
        answer += pairsThatMeet(allHave, allNeed) - 1;  // viz: split
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    long long K;
    cin >> n >> K;
    vector<int> u(n - 1), v(n - 1), w(n - 1);
    for (int i = 0; i < n - 1; i++) cin >> u[i] >> v[i] >> w[i];
    cout << countTrips(n, K, u, v, w) << '\n';
    return 0;
}
