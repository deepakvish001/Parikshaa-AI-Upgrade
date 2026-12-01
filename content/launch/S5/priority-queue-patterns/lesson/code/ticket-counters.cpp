#include <bits/stdc++.h>
using namespace std;

// Scheduling: each customer goes to the counter that is free the earliest.
// pair<long long, int> = (free time, counter id). greater<> makes a min-heap;
// pairs compare the first value, then the second, so a tie goes to the smaller id.
int main() {
    vector<int> need = {7, 3, 5, 2, 6, 4, 1, 8};  // service minutes, in queue order
    int k = 3;
    priority_queue<pair<long long, int>, vector<pair<long long, int>>, greater<>> freeAt;
    for (int c = 0; c < k; c++) freeAt.push({0, c});
    long long last = 0;
    for (int i = 0; i < (int)need.size(); i++) {
        auto [t, c] = freeAt.top();
        freeAt.pop();
        long long end = t + need[i];
        cout << "customer " << i << " (" << need[i] << " min): counter " << c
             << ", from " << t << " to " << end << "\n";
        freeAt.push({end, c});
        last = max(last, end);
    }
    cout << "all done at minute " << last << "\n";

    // Same idea: how many rooms do these meetings need? Sort by start;
    // a min-heap holds the end times of rooms in use. Reuse the room that ends first.
    vector<pair<int, int>> meet = {{9, 12}, {10, 11}, {11, 14}, {12, 15}, {13, 14}, {14, 16}};
    sort(meet.begin(), meet.end());
    priority_queue<int, vector<int>, greater<int>> ends;
    size_t rooms = 0;
    for (auto [s, e] : meet) {
        if (!ends.empty() && ends.top() <= s) ends.pop();  // that room is free again
        ends.push(e);
        rooms = max(rooms, ends.size());
    }
    cout << "rooms needed: " << rooms << "\n";
}
