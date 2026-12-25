#include <bits/stdc++.h>
using namespace std;

static vector<int> strength;
static long long used = 0, limitQ = 0;

bool ask(int i, int c) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    return c >= strength[i - 1];
}

vector<int> cheapestSafes(int m, int k) {
    // TODO: your code here
    return {};
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int m, k;
    cin >> m >> k;
    strength.resize(m);
    for (int& x : strength) cin >> x;
    limitQ = m + 40000LL;
    vector<int> answer = cheapestSafes(m, k);
    for (size_t i = 0; i < answer.size(); i++) printf("%d%c", answer[i], i + 1 == answer.size() ? '\n' : ' ');
    return 0;
}
