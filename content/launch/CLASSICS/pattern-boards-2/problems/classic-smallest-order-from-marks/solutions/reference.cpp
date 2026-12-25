#include <bits/stdc++.h>
using namespace std;

// Return the smallest permutation of 1..n that fits the marks.
vector<int> smallestOrder(int n, const string& marks) {
    vector<int> out, hold;
    for (int i = 1; i <= n; i++) {
        hold.push_back(i);  // viz: push
        if (i == n || marks[i - 1] == 'R') {
            while (!hold.empty()) {
                out.push_back(hold.back());
                hold.pop_back();
            }
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    string marks;
    if (n > 1) cin >> marks;
    vector<int> out = smallestOrder(n, marks);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
