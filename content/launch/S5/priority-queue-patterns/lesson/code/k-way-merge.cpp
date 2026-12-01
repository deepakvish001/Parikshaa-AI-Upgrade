#include <bits/stdc++.h>
using namespace std;

// Worked example 2: merge k sorted lists with a min-heap of (value, list, index).
// The heap holds at most one entry per list: the front of that list.
int main() {
    vector<vector<int>> lists = {{3, 9, 14, 22, 30}, {1, 9, 17}, {5, 6, 25, 26, 27, 40}};
    int k = lists.size();
    // tuple compares the value first, then the list, then the index.
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<>> pq;
    for (int i = 0; i < k; i++)
        if (!lists[i].empty()) pq.push({lists[i][0], i, 0});
    vector<int> merged;
    while (!pq.empty()) {
        auto [v, li, idx] = pq.top();
        pq.pop();
        merged.push_back(v);
        string line = "take " + to_string(v) + " from list " + to_string(li);
        if (idx + 1 < (int)lists[li].size()) {
            pq.push({lists[li][idx + 1], li, idx + 1});
            line += ", push " + to_string(lists[li][idx + 1]);
        } else {
            line += ", list " + to_string(li) + " is done";
        }
        cout << line << "\n";
    }
    cout << "merged:";
    for (int v : merged) cout << " " << v;
    cout << "\n";

    // 1000 lists of 1000 values each: N = 1000000, cost O(N log k).
    int K = 1000, M = 1000;
    vector<vector<int>> big(K, vector<int>(M));
    long long x = 7;
    vector<int> all;
    for (auto& l : big) {
        for (int& v : l) { x = (x * 1103515245 + 12345) % 2147483648LL; v = x % 1000000; }
        sort(l.begin(), l.end());
        all.insert(all.end(), l.begin(), l.end());
    }
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<>> h;
    for (int i = 0; i < K; i++) h.push({big[i][0], i, 0});
    vector<int> out;
    int maxSize = 0;
    while (!h.empty()) {
        maxSize = max(maxSize, (int)h.size());
        auto [v, li, idx] = h.top();
        h.pop();
        out.push_back(v);
        if (idx + 1 < M) h.push({big[li][idx + 1], li, idx + 1});
    }
    sort(all.begin(), all.end());
    cout << "merged " << out.size() << " values, largest heap size " << maxSize
         << ", same as full sort: " << (out == all ? "yes" : "no") << "\n";
}
