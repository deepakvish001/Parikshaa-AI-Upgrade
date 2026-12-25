#include <bits/stdc++.h>
using namespace std;

int largestGroup(const vector<int>& numbers) {
    int top = *max_element(numbers.begin(), numbers.end());
    vector<int> spf(top + 1, 0), parent(top + 1);
    for (int i = 0; i <= top; i++) parent[i] = i;
    for (int i = 2; i <= top; i++)
        if (spf[i] == 0)
            for (int j = i; j <= top; j += i)
                if (spf[j] == 0) spf[j] = i;
    auto root = [&](int x) {
        while (parent[x] != x) {
            parent[x] = parent[parent[x]];
            x = parent[x];
        }
        return x;
    };
    for (int x : numbers) {
        int rest = x;
        while (rest > 1) {
            int p = spf[rest];
            int a = root(p);
            parent[a] = root(spf[x]);
            while (rest % p == 0) rest /= p;
        }
    }
    vector<int> players(top + 1, 0);
    int best = 1;
    for (int x : numbers) {
        if (x > 1) {
            int head = root(spf[x]);
            players[head]++;  // viz: count
            if (players[head] > best) best = players[head];
        }
    }
    return best;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> numbers(n);
    for (int& x : numbers) cin >> x;
    cout << largestGroup(numbers) << '\n';
    return 0;
}
