#include <bits/stdc++.h>
using namespace std;

// A max-heap of the k closest so far, ordered by the pair (distance, roll).
// The top is the farthest kept student; among equal distances, the larger roll number.
vector<int> closestK(const vector<long long>& h, long long T, int k) {
    priority_queue<pair<long long, int>> heap;
    for (int i = 0; i < (int)h.size(); i++) {
        int roll = i + 1;
        long long d = llabs(h[i] - T);  // up to 3 * 10^9: needs 64 bits
        heap.push({d, roll});  // viz: push
        if ((int)heap.size() > k) {
            pair<long long, int> top = heap.top();
            heap.pop();  // viz: evict
        }
    }
    // Popping gives the farthest first, so fill the answer from the back.
    vector<int> ans(heap.size());
    for (int j = (int)ans.size() - 1; j >= 0; j--) {
        ans[j] = heap.top().second;
        heap.pop();
    }
    return ans;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long T;
    cin >> n >> k >> T;
    vector<long long> h(n);
    for (auto& x : h) cin >> x;
    vector<int> ans = closestK(h, T, k);
    string out;
    for (int j = 0; j < (int)ans.size(); j++) {
        if (j) out += ' ';
        out += to_string(ans[j]);
    }
    out += '\n';
    cout << out;
    return 0;
}
