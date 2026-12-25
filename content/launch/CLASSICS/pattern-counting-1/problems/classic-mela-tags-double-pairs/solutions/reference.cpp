#include <bits/stdc++.h>
using namespace std;

bool canPairAll(vector<int> tags) {
    unordered_map<long long, int> left;
    for (int x : tags) left[x]++;
    sort(tags.begin(), tags.end(), [](int a, int b) { return llabs((long long)a) < llabs((long long)b); });
    for (int x : tags) {
        if (left[x] == 0) continue;  // viz: look
        left[x]--;
        auto it = left.find(2LL * x);
        if (it == left.end() || it->second == 0) return false;
        it->second--;
    }
    return true;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> tags(n);
    for (int& x : tags) cin >> x;
    cout << (canPairAll(tags) ? "YES" : "NO") << '\n';
    return 0;
}
