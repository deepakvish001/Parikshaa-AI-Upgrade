#include <bits/stdc++.h>
using namespace std;

vector<int> serveMinutes(const vector<int>& a, const vector<int>& h) {
    int n = a.size();
    vector<deque<int>> lines(n + 1);
    vector<int> plates(n + 1, 0), answer(n, 0);
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    int t = 0, i = 0;
    while (i < n || !heap.empty()) {
        if (heap.empty()) t = max(t, a[i]);
        while (i < n && a[i] <= t) {
            int g = h[i];
            lines[g].push_back(i);
            if (lines[g].size() == 1) heap.push({plates[g], i});
            i++;
        }
        int s = heap.top().second;
        heap.pop();
        int g = h[s];
        lines[g].pop_front();
        answer[s] = t;  // viz: plate
        plates[g]++;
        if (!lines[g].empty()) heap.push({plates[g], lines[g].front()});
        else plates[g] = 0;
        t++;
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> a(n), h(n);
    for (int i = 0; i < n; i++) cin >> a[i] >> h[i];
    vector<int> answer = serveMinutes(a, h);
    for (int i = 0; i < n; i++) cout << answer[i] << (i + 1 < n ? ' ' : '\n');
    return 0;
}
