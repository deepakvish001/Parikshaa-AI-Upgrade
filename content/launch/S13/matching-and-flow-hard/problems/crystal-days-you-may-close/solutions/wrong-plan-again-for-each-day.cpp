#include <bits/stdc++.h>
using namespace std;

int main() {
    int n, m;
    scanf("%d %d", &n, &m);
    vector<vector<int>> opens(n + 2);
    for (int i = 0; i < m; i++) {
        int l, r;
        scanf("%d %d", &l, &r);
        opens[l].push_back(r);
    }
    auto most = [&](int closed) {
        priority_queue<int, vector<int>, greater<int>> ready;
        int grown = 0;
        for (int day = 1; day <= n; day++) {
            for (int r : opens[day]) ready.push(r);
            if (day == closed) continue;
            while (!ready.empty() && ready.top() < day) ready.pop();
            if (!ready.empty()) {
                grown++;
                ready.pop();
            }
        }
        return grown;
    };
    int best = most(0);
    string days;
    for (int d = 1; d <= n; d++) days += most(d) == best ? '1' : '0';
    printf("%d\n%s\n", best, days.c_str());
}
