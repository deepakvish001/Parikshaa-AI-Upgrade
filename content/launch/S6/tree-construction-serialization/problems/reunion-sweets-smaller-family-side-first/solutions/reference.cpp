#include <bits/stdc++.h>
using namespace std;

// Return the person numbers in queue order.
vector<int> sweetQueue(int n, const vector<int>& left, const vector<int>& right) {
    vector<int> topDown{1};
    for (size_t i = 0; i < topDown.size(); i++) {
        int p = topDown[i];
        if (left[p]) topDown.push_back(left[p]);
        if (right[p]) topDown.push_back(right[p]);
    }
    vector<int> people(n + 1, 0), order, stack{1};
    for (int i = n - 1; i >= 0; i--) {
        int p = topDown[i];
        people[p] = 1 + people[left[p]] + people[right[p]];
    }
    while (!stack.empty()) {
        int p = stack.back();
        stack.pop_back();
        order.push_back(p);  // viz: give
        int first = left[p], second = right[p];
        if (people[second] < people[first] || !first) swap(first, second);
        if (second) stack.push_back(second);
        if (first) stack.push_back(first);
    }
    return order;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int p = 1; p <= n; p++) cin >> left[p] >> right[p];
    vector<int> order = sweetQueue(n, left, right);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << order[i];
    cout << '\n';
    return 0;
}
