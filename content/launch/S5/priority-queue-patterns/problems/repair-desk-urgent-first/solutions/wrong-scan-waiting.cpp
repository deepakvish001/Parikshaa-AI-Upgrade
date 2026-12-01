#include <bits/stdc++.h>
using namespace std;

// SLOW: keeps the waiting phones in a plain list and scans all of them every time it must pick the
// next repair. Correct, but O(n^2) when many phones wait: about 2 * 10^9 steps for 6 * 10^4 phones.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n;
        cin >> n;
        vector<long long> arrive(n), need(n), urg(n);
        for (int j = 0; j < n; j++) cin >> arrive[j] >> need[j] >> urg[j];
        auto before = [&](int a, int b) {
            if (urg[a] != urg[b]) return urg[a] > urg[b];
            if (arrive[a] != arrive[b]) return arrive[a] < arrive[b];
            return a < b;
        };
        vector<int> order(n);
        iota(order.begin(), order.end(), 0);
        sort(order.begin(), order.end(), [&](int a, int b) { return arrive[a] != arrive[b] ? arrive[a] < arrive[b] : a < b; });
        vector<int> waiting;
        vector<long long> rem(need);
        vector<int> done;
        long long now = 0, wait = 0;
        int pauses = 0, nxt = 0, running = -1;
        while ((int)done.size() < n) {
            if (running == -1) {
                if (waiting.empty() && nxt < n) now = max(now, arrive[order[nxt]]);
                while (nxt < n && arrive[order[nxt]] <= now) waiting.push_back(order[nxt++]);
                int bi = 0;
                for (int q = 1; q < (int)waiting.size(); q++)
                    if (before(waiting[q], waiting[bi])) bi = q;
                running = waiting[bi];
                waiting.erase(waiting.begin() + bi);
            }
            long long end = now + rem[running];
            if (nxt == n || end <= arrive[order[nxt]]) {
                now = end;
                done.push_back(running + 1);
                wait += now - arrive[running] - need[running];
                running = -1;
            } else {
                long long tt = arrive[order[nxt]];
                rem[running] -= tt - now;
                now = tt;
                bool better = false;
                while (nxt < n && arrive[order[nxt]] == now) {
                    if (before(order[nxt], running)) better = true;
                    waiting.push_back(order[nxt++]);
                }
                if (better) {
                    waiting.push_back(running);
                    pauses++;
                    running = -1;
                }
            }
        }
        for (int q = 0; q < n; q++) cout << (q ? " " : "") << done[q];
        cout << '\n' << wait << ' ' << pauses << '\n';
    }
    return 0;
}
