#include <bits/stdc++.h>
using namespace std;

// Worked example 1. A train logs its speed (km/h) once a minute.
// For every 4 minutes in a row, find the top speed, the lowest speed and the spread.
// Two deques of indices: maxDq keeps values falling from front to back,
// minDq keeps values rising from front to back.
int main() {
    vector<int> speed = {52, 60, 58, 41, 47, 63, 63, 55, 39, 50};
    int k = 4, n = speed.size();
    deque<int> maxDq, minDq;
    int worstStart = 0, worstSpread = -1;
    for (int i = 0; i < n; i++) {
        while (!maxDq.empty() && speed[maxDq.back()] <= speed[i]) maxDq.pop_back();
        maxDq.push_back(i);
        while (!minDq.empty() && speed[minDq.back()] >= speed[i]) minDq.pop_back();
        minDq.push_back(i);
        if (maxDq.front() <= i - k) maxDq.pop_front();  // front/back: we use both ends
        if (minDq.front() <= i - k) minDq.pop_front();
        if (i >= k - 1) {
            int hi = speed[maxDq.front()], lo = speed[minDq.front()];
            cout << "minutes " << i - k + 1 << "-" << i << ": top " << hi << ", lowest " << lo
                 << ", spread " << hi - lo << " (deque sizes " << maxDq.size() << " and " << minDq.size() << ")\n";
            if (hi - lo > worstSpread) {
                worstSpread = hi - lo;
                worstStart = i - k + 1;
            }
        }
    }
    cout << "most uneven stretch: minutes " << worstStart << "-" << worstStart + k - 1
         << ", spread " << worstSpread << "\n";
}
