#include <bits/stdc++.h>
using namespace std;

// Return the form run of every match.
vector<int> formRuns(const vector<int>& points) {
    int n = points.size();
    vector<int> run(n), none, one, moved;
    for (int i = 0; i < n; i++) run[i] = i + 1;
    for (int j = n - 1; j >= 0; j--) {
        int value = points[j];
        while (!one.empty() && points[one.back()] <= value) {
            run[one.back()] = one.back() - j;
            one.pop_back();
        }
        moved.clear();
        while (!none.empty() && points[none.back()] <= value) {
            moved.push_back(none.back());
            none.pop_back();
        }
        one.insert(one.end(), moved.rbegin(), moved.rend());
        none.push_back(j);  // viz: match
    }
    return run;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> points(n);
    for (int& v : points) cin >> v;
    for (int v : formRuns(points)) cout << v << ' ';
    cout << '\n';
    return 0;
}
