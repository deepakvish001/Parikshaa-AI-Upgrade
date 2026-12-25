#include <bits/stdc++.h>
using namespace std;

// Arrays are 1-based (places 0 and 1 are not used); shares[v] is the list c_1..c_t. Return m numbers.
vector<long long> bestHarvest(int n, int m, const vector<int>& parent, const vector<int>& toll,
                              const vector<vector<int>>& shares) {
    vector<priority_queue<long long>> heaps(n + 1);  // gains without the shift
    vector<long long> shift(n + 1, 0);               // to be added to every gain of the heap
    vector<long long> forever(n + 1, 0);             // the gain of every later picker
    vector<char> seen(n + 1, 0);
    for (int v = n; v >= 2; v--) {
        auto& heap = heaps[v];
        vector<long long> gains;
        for (int share : shares[v]) {
            if (!heap.empty() && heap.top() + shift[v] > forever[v]) {
                gains.push_back(heap.top() + shift[v] + share);
                heap.pop();
            } else {
                gains.push_back(forever[v] + share);
            }
        }
        for (long long gain : gains) heap.push(gain - shift[v]);
        shift[v] -= toll[v];
        forever[v] -= toll[v];
        int up = parent[v];  // viz: join
        if (!seen[up]) {
            seen[up] = 1;
            swap(heaps[up], heap);
            shift[up] = shift[v];
            forever[up] = forever[v];
            continue;
        }
        if (heaps[up].size() < heap.size()) {
            swap(heaps[up], heap);
            swap(shift[up], shift[v]);
        }
        while (!heap.empty()) {
            heaps[up].push(heap.top() + shift[v] - shift[up]);
            heap.pop();
        }
        forever[up] = max(forever[up], forever[v]);
    }
    vector<long long> answers;
    long long total = 0;
    auto& heap = heaps[1];
    for (int k = 1; k <= m; k++) {
        if (!heap.empty() && heap.top() + shift[1] > forever[1]) {
            total += heap.top() + shift[1];
            heap.pop();
        } else {
            total += forever[1];
        }
        answers.push_back(total);
    }
    return answers;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> parent(n + 1, 0), toll(n + 1, 0);
    vector<vector<int>> shares(n + 1);
    for (int v = 2; v <= n; v++) {
        int t;
        cin >> parent[v] >> toll[v] >> t;
        shares[v].resize(t);
        for (int& c : shares[v]) cin >> c;
    }
    vector<long long> answers = bestHarvest(n, m, parent, toll, shares);
    for (int k = 0; k < m; k++) cout << answers[k] << (k + 1 < m ? ' ' : '\n');
    return 0;
}
