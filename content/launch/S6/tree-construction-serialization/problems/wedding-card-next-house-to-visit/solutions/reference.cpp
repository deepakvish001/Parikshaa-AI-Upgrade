#include <bits/stdc++.h>
using namespace std;

// Return the next house after house 1, house 2, ..., house n.
vector<int> nextHouses(int n, const vector<int>& left, const vector<int>& right) {
    vector<int> after(n + 1, 0), stack{1};
    int previous = 0;
    while (!stack.empty()) {
        int house = stack.back();
        stack.pop_back();
        after[previous] = house;  // viz: link
        previous = house;
        if (right[house]) stack.push_back(right[house]);
        if (left[house]) stack.push_back(left[house]);
    }
    return vector<int>(after.begin() + 1, after.end());
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> left(n + 1, 0), right(n + 1, 0);
    for (int h = 1; h <= n; h++) cin >> left[h] >> right[h];
    vector<int> after = nextHouses(n, left, right);
    for (int i = 0; i < n; i++) cout << (i ? " " : "") << after[i];
    cout << '\n';
    return 0;
}
