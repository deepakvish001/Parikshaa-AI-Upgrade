#include <bits/stdc++.h>
using namespace std;

// Node i has number value[i] and children left[i], right[i] (0 = none). Root is 1.
class BookCursor {
    const vector<int>& value;
    const vector<int>& left;
    const vector<int>& right;
    vector<int> path;
    void pushLeft(int node) {
        while (node) {
            path.push_back(node);  // viz: push
            node = left[node];
        }
    }
public:
    BookCursor(const vector<int>& v, const vector<int>& l, const vector<int>& r) : value(v), left(l), right(r) {
        pushLeft(1);
    }
    bool hasNext() {
        return path.size() > 1;
    }
    int next() {
        if (path.empty()) return -1;
        int node = path.back();
        path.pop_back();
        pushLeft(right[node]);
        return value[node];
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> value(n + 1), left(n + 1), right(n + 1);
    for (int i = 1; i <= n; i++) cin >> value[i] >> left[i] >> right[i];
    BookCursor cursor(value, left, right);
    while (q--) {
        char op;
        cin >> op;
        if (op == 'h') cout << (cursor.hasNext() ? 1 : 0) << '\n';
        else cout << cursor.next() << '\n';
    }
    return 0;
}
