#include <bits/stdc++.h>
using namespace std;

vector<string> mergeQueues(const vector<int>& a, const vector<int>& b) {
    int n = a.size(), m = b.size();
    int i = 0, j = 0;
    vector<string> res;
    res.reserve(n + m);
    // Both queues still have students: compare the two students at the front.
    while (i < n && j < m) {
        if (a[i] <= b[j]) {
            // <= sends queue A first on equal heights: this keeps the merge stable.
            res.push_back("A" + to_string(i + 1));  // viz: take-a
            i++;
        } else {
            res.push_back("B" + to_string(j + 1));  // viz: take-b
            j++;
        }
    }
    // One queue is empty now. The rest of the other queue is already in order.
    while (i < n) {
        res.push_back("A" + to_string(i + 1));  // viz: rest
        i++;
    }
    while (j < m) {
        res.push_back("B" + to_string(j + 1));  // viz: rest
        j++;
    }
    return res;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> a(n), b(m);
    for (int& x : a) cin >> x;
    for (int& x : b) cin >> x;
    vector<string> res = mergeQueues(a, b);
    string out;
    for (size_t k = 0; k < res.size(); k++) {
        if (k > 0) out += ' ';
        out += res[k];
    }
    out += '\n';
    cout << out;
    return 0;
}
