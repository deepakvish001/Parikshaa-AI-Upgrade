#include <bits/stdc++.h>
using namespace std;

// Correct but too slow: tries every 3 days i < j < k and keeps the zero-sum triplets in a set.
// That is n(n-1)(n-2)/6 checks, about 10^10 for n = 4000.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> d(n);
    for (auto &v : d) cin >> v;
    sort(d.begin(), d.end());
    set<array<int, 3>> found;
    for (int i = 0; i < n; i++)
        for (int j = i + 1; j < n; j++)
            for (int k = j + 1; k < n; k++)
                if (d[i] + d[j] + d[k] == 0) found.insert({d[i], d[j], d[k]});
    string out = to_string(found.size()) + "\n";
    for (auto &f : found) out += to_string(f[0]) + " " + to_string(f[1]) + " " + to_string(f[2]) + "\n";
    cout << out;
    return 0;
}
