#include <bits/stdc++.h>
using namespace std;

int printCost(const string& s, int a, int b) {
    int n = s.size();
    vector<int> longest(n, 0), same(n + 1, 0), mirror(n + 1, 0);
    for (int i = n - 1; i >= 0; i--) {
        for (int k = 0; k < i; k++) {
            same[k] = s[i] == s[k] ? same[k + 1] + 1 : 0;
            longest[i] = max(longest[i], min(same[k], i - k));
        }
        for (int e = i; e >= 0; e--) {
            mirror[e] = s[i] == s[e] ? (e > 0 ? mirror[e - 1] : 0) + 1 : 0;
            if (e < i) longest[i] = max(longest[i], min(mirror[e], e + 1));
        }
        same[i] = s[i] == s[i] ? same[i + 1] + 1 : 0;
    }
    vector<int> cost(n + 1, 0);
    int start = 0;
    for (int end = 1; end <= n; end++) {
        while (start < end && start + longest[start] < end) start++;
        int best = cost[end - 1] + a;
        if (start < end) best = min(best, cost[start] + b);
        cost[end] = best;  // viz: fill
    }
    return cost[n];
}

int main() {
    string s;
    int a, b;
    cin >> s >> a >> b;
    cout << printCost(s, a, b) << '\n';
    return 0;
}
