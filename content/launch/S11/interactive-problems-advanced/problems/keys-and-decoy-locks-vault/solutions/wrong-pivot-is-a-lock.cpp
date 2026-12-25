#include <bits/stdc++.h>
using namespace std;

static vector<int> keySize, lockSize;
static long long used = 0, limitQ = 0;

int ask(int i, int j) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    int a = keySize[i - 1], b = lockSize[j - 1];
    return (a > b) - (a < b);
}

vector<int> matchKeys(int n, int m) {
    mt19937 rng(20260);
    vector<int> answer(n, 0);
    vector<pair<vector<int>, vector<int>>> work(1);
    for (int i = 1; i <= n; i++) work[0].first.push_back(i);
    for (int j = 1; j <= m; j++) work[0].second.push_back(j);
    while (!work.empty()) {
        auto [keys, locks] = move(work.back());
        work.pop_back();
        if (keys.empty()) continue;
        int pivot = 0, chosen = locks.empty() ? 1 : locks[rng() % locks.size()];
        for (int i : keys)
            if (ask(i, chosen) == 0) pivot = i;
        if (pivot == 0) {
            continue;
        }
        vector<int> smallLocks, bigLocks, smallKeys, bigKeys;
        int partner = 0;
        for (int j : locks) {
            int r = ask(pivot, j);
            if (r > 0) smallLocks.push_back(j);
            else if (r < 0) bigLocks.push_back(j);
            else partner = j;
        }
        answer[pivot - 1] = partner;  // viz: pair
        for (int i : keys) {
            if (i == pivot) continue;
            if (ask(i, partner) < 0) smallKeys.push_back(i);
            else bigKeys.push_back(i);
        }
        work.push_back({smallKeys, smallLocks});
        work.push_back({bigKeys, bigLocks});  // viz: split
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    keySize.resize(n);
    lockSize.resize(m);
    for (int& x : keySize) cin >> x;
    for (int& x : lockSize) cin >> x;
    int bits = 32 - __builtin_clz(n);
    limitQ = 3LL * (n + m) * bits;
    vector<int> answer = matchKeys(n, m);
    for (int i = 0; i < n; i++) printf("%d%c", answer[i], i + 1 == n ? '\n' : ' ');
    return 0;
}
