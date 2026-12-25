#include <bits/stdc++.h>
using namespace std;

static vector<int> marked;
static long long used = 0, limitQ = 0;

bool ask(int l, int r) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    auto at = lower_bound(marked.begin(), marked.end(), l);
    return at != marked.end() && *at <= r;
}

vector<int> findMarked(int n, int k) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, k;
    cin >> n >> k;
    marked.resize(k);
    for (int& x : marked) cin >> x;
    int level = 31 - __builtin_clz(n / k);
    limitQ = (long long)k * (level + 3);
    vector<int> answer = findMarked(n, k);
    for (size_t i = 0; i < answer.size(); i++) printf("%d%c", answer[i], i + 1 == answer.size() ? '\n' : ' ');
    return 0;
}
