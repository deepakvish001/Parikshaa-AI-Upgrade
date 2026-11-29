#include <bits/stdc++.h>
using namespace std;

struct Choice {
    long long cost;
    string name;
};

// Return the cheaper plan's cost and its name: "DAILY", "MONTHLY" or "SAME".
Choice choosePlan(long long d, long long m, const vector<int>& used) {
    // TODO: your code here
    return {0, "SAME"};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long d, m;
    cin >> d >> m;
    vector<int> used(30);
    for (int i = 0; i < 30; i++) cin >> used[i];
    Choice c = choosePlan(d, m, used);
    cout << c.cost << ' ' << c.name << '\n';
    return 0;
}
