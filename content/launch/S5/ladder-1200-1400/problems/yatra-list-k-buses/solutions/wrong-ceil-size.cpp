#include <bits/stdc++.h>
using namespace std;

struct Node {
    int val;
    Node* next;
};

// Wrong: every bus takes ceil(n / k) yatris until the chain runs out. For n = 10, k = 4
// the sizes are 3 3 3 1 instead of 3 3 2 2: the sizes can differ by more than 1.
int main() {
    int n, k;
    cin >> n >> k;
    vector<Node> pool(n);
    for (int i = 0; i < n; i++) {
        cin >> pool[i].val;
        pool[i].next = (i + 1 < n) ? &pool[i + 1] : nullptr;
    }
    Node* cur = n > 0 ? &pool[0] : nullptr;
    int size = (n + k - 1) / k;
    for (int b = 0; b < k; b++) {
        vector<int> vals;
        for (int s = 0; s < size && cur != nullptr; s++) {
            vals.push_back(cur->val);
            cur = cur->next;
        }
        cout << vals.size();
        for (int v : vals) cout << ' ' << v;
        cout << '\n';
    }
    return 0;
}
