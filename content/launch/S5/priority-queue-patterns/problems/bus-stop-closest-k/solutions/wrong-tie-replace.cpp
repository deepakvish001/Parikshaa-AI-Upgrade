#include <bits/stdc++.h>
using namespace std;

// Wrong: when the heap is full, a new student replaces the farthest kept one if the new
// distance is <= the farthest distance. On an equal distance the new student has the larger
// roll number, so he should lose the tie, but this code lets him in.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    long long T;
    cin >> n >> k >> T;
    priority_queue<pair<long long, int>> heap;
    for (int i = 0; i < n; i++) {
        long long x;
        cin >> x;
        long long d = llabs(x - T);
        if ((int)heap.size() < k) {
            heap.push({d, i + 1});
        } else if (d <= heap.top().first) {
            heap.pop();
            heap.push({d, i + 1});
        }
    }
    vector<int> ans(heap.size());
    for (int j = (int)ans.size() - 1; j >= 0; j--) {
        ans[j] = heap.top().second;
        heap.pop();
    }
    for (int j = 0; j < (int)ans.size(); j++) cout << (j ? " " : "") << ans[j];
    cout << '\n';
    return 0;
}
