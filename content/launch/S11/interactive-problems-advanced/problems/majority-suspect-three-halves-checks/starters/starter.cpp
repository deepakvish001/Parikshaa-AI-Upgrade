#include <bits/stdc++.h>
using namespace std;

static vector<int> names;
static long long used = 0, limitQ = 0;

bool same(int i, int j) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    return names[i - 1] == names[j - 1];
}

int findTip(int n) {
    // TODO: your code here
    return -1;
}

int main() {
    int n;
    if (scanf("%d", &n) != 1) return 0;
    names.resize(n);
    for (int& x : names) if (scanf("%d", &x) != 1) return 0;
    limitQ = 3LL * n / 2;
    int tip = findTip(n);
    if (tip == -1) puts("-1");
    else if (tip >= 1 && tip <= n) printf("%d\n", names[tip - 1]);
    else puts("no such tip");
    return 0;
}
