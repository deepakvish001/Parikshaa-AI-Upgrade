#include <bits/stdc++.h>
using namespace std;

// colour[i] is the colour of frame i (index 0 unused). Return the counts.
vector<int> matchingJoins(vector<int> colour, const vector<int>& cuts) {
    int n = colour.size() - 1;
    vector<int> left(n + 2), right(n + 2), out;
    for (int i = 0; i < n + 2; i++) left[i] = i - 1, right[i] = i + 1;
    colour.push_back(0);
    int same = 0;
    for (int i = 1; i < n; i++) same += colour[i] == colour[i + 1];
    for (int x : cuts) {
        int a = left[x], b = right[x];
        same -= (colour[a] == colour[x]) + (colour[x] == colour[b]);
        same += a > 0 && b <= n && colour[a] == colour[b];
        right[a] = b;
        left[b] = a;
        out.push_back(same);  // viz: cut
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, q;
    cin >> n >> q;
    vector<int> colour(n + 1, 0), cuts(q);
    for (int i = 1; i <= n; i++) cin >> colour[i];
    for (int& x : cuts) cin >> x;
    vector<int> out = matchingJoins(colour, cuts);
    for (size_t i = 0; i < out.size(); i++) cout << (i ? " " : "") << out[i];
    cout << '\n';
    return 0;
}
