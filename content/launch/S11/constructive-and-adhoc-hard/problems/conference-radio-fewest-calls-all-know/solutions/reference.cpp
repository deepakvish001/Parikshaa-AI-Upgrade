#include <bits/stdc++.h>
using namespace std;

// Return the list of calls, each a list of keepers numbered from 1.
vector<vector<int>> radioCalls(int n, int k) {
    vector<vector<int>> calls;
    if (n == 1) return calls;
    if (n <= k) {
        calls.emplace_back();
        for (int v = 1; v <= n; v++) calls[0].push_back(v);
        return calls;
    }
    if ((long long)k * k < n) {
        int core = k * k;
        for (int j = 0, a = core + 1; a <= n; j++, a += k - 1) {
            vector<int> c{j % core + 1};
            for (int v = a; v <= min(n, a + k - 2); v++) c.push_back(v);
            calls.push_back(c);
        }
        vector<vector<int>> gather = calls;
        for (int i = 0; i < k; i++) {
            vector<int> c;
            for (int j = 0; j < k; j++) c.push_back(i * k + j + 1);
            calls.push_back(c);
        }
        for (int j = 0; j < k; j++) {
            vector<int> c;
            for (int i = 0; i < k; i++) c.push_back(i * k + j + 1);
            calls.push_back(c);
        }
        calls.insert(calls.end(), gather.begin(), gather.end());
        return calls;
    }
    int r = (n + k - 1) / k, s = n - (r - 1) * k, informed = 1;
    vector<int> rest;
    if (r - 1 + s <= k) {
        vector<int> mixed;
        for (int i = 0; i < r - 1; i++) {
            vector<int> c;
            for (int j = 1; j <= k; j++) c.push_back(i * k + j);
            calls.push_back(c);
            mixed.push_back(i * k + 1);
            for (int j = 2; j <= k; j++) rest.push_back(i * k + j);
        }
        for (int v = (r - 1) * k + 1; v <= n; v++) mixed.push_back(v);
        calls.push_back(mixed);
    } else {
        vector<int> left(r);
        for (int g = 0; g < r; g++) {
            left[g] = (n - g + r - 1) / r;
            vector<int> c;
            for (int v = g + 1; v <= n; v += r) c.push_back(v);
            calls.push_back(c);  // viz: group
        }
        while (*min_element(left.begin(), left.end()) > 0) {
            vector<int> call;
            for (int g = 0; g < r; g++) {
                left[g]--;
                call.push_back(g + 1 + left[g] * r);
            }
            while ((int)call.size() < k) {
                int g = max_element(left.begin(), left.end()) - left.begin();
                if (left[g] == 0) break;
                left[g]--;
                call.push_back(g + 1 + left[g] * r);
            }
            calls.push_back(call);  // viz: mix
        }
        informed = calls[r][0];
        for (int g = 0; g < r; g++)
            for (int j = 0; j < left[g]; j++) rest.push_back(g + 1 + j * r);
    }
    for (size_t a = 0; a < rest.size(); a += k - 1) {
        vector<int> c{informed};
        for (size_t b = a; b < rest.size() && b < a + k - 1; b++) c.push_back(rest[b]);
        calls.push_back(c);
    }
    return calls;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    while (t--) {
        int n, k;
        cin >> n >> k;
        auto calls = radioCalls(n, k);
        cout << calls.size() << '\n';
        for (auto& c : calls) {
            cout << c.size();
            for (int v : c) cout << ' ' << v;
            cout << '\n';
        }
    }
    return 0;
}
