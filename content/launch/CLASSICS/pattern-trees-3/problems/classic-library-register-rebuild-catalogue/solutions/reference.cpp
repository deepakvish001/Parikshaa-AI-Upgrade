#include <bits/stdc++.h>
using namespace std;

// pre is the register. Return the closing list, or an empty vector when no search tree gives the register.
vector<int> rebuildShelf(int n, const vector<int>& pre) {
    vector<int> left(n, -1), right(n, -1), stack = {0};
    int low = 0;
    for (int i = 1; i < n; i++) {
        int code = pre[i];
        if (code < low) return {};
        int parent = -1;
        while (!stack.empty() && pre[stack.back()] < code) {
            parent = stack.back();
            stack.pop_back();
        }
        if (parent < 0) {
            left[stack.back()] = i;
        } else {
            right[parent] = i;
            low = pre[parent];
        }
        stack.push_back(i);  // viz: place
    }
    vector<int> closing, todo = {0};
    while (!todo.empty()) {
        int i = todo.back();
        todo.pop_back();
        closing.push_back(pre[i]);
        if (left[i] >= 0) todo.push_back(left[i]);
        if (right[i] >= 0) todo.push_back(right[i]);
    }
    reverse(closing.begin(), closing.end());
    return closing;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> pre(n);
    for (int& code : pre) cin >> code;
    vector<int> closing = rebuildShelf(n, pre);
    if (closing.empty()) {
        cout << -1 << '\n';
    } else {
        for (size_t i = 0; i < closing.size(); i++) cout << (i ? " " : "") << closing[i];
        cout << '\n';
    }
    return 0;
}
