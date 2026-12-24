#include <bits/stdc++.h>
using namespace std;

// kinds[i] is 'A' or 'L'. Return the bed of every arrival, 0 if none.
vector<int> assignBeds(int k, const vector<char>& kinds, const vector<int>& ids) {
    struct Stack : vector<int> {
        int top() const { return back(); }
        void pop() { pop_back(); }
        void push(int v) { push_back(v); }
    } freed;
    int unused = 1;
    deque<int> line;
    vector<int> bed(100001, 0), order;
    vector<bool> gone(100001, false);
    for (size_t i = 0; i < kinds.size(); i++) {
        const int p = ids[i];
        if (kinds[i] == 'A') {
            order.push_back(p);
            if (!freed.empty()) {
                bed[p] = freed.top();  // viz: reuse
                freed.pop();
            } else if (unused <= k) {
                bed[p] = unused++;  // viz: fresh
            } else {
                line.push_back(p);  // viz: wait
            }
            continue;
        }
        if (bed[p] == 0) {
            gone[p] = true;  // viz: quit
            continue;
        }
        while (!line.empty() && gone[line.front()]) line.pop_front();
        if (!line.empty()) {
            bed[line.front()] = bed[p];  // viz: hand
            line.pop_front();
        } else {
            freed.push(bed[p]);  // viz: free
        }
    }
    vector<int> result;
    for (int p : order) result.push_back(bed[p]);
    return result;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int k, q;
    cin >> k >> q;
    vector<char> kinds(q);
    vector<int> ids(q);
    for (int i = 0; i < q; i++) cin >> kinds[i] >> ids[i];
    const auto result = assignBeds(k, kinds, ids);
    for (size_t i = 0; i < result.size(); i++) cout << (i ? " " : "") << result[i];
    cout << '\n';
    return 0;
}
