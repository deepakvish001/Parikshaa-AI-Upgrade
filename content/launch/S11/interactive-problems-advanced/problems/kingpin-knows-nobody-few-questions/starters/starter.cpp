#include <bits/stdc++.h>
using namespace std;

static vector<long long> edgesList;
static long long used = 0, limitQ = 0;

bool ask(int a, int b) {
    if (++used > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    return binary_search(edgesList.begin(), edgesList.end(), a * 100000LL + b);
}

int findKingpin(int n) {
    // TODO: your code here
    return -1;
}

int main() {
    int n, m;
    if (scanf("%d %d", &n, &m) != 2) return 0;
    for (int i = 0; i < m; i++) {
        int a, b;
        if (scanf("%d %d", &a, &b) != 2) return 0;
        edgesList.push_back(a * 100000LL + b);
    }
    sort(edgesList.begin(), edgesList.end());
    int L = 0;
    while ((2 << L) <= n) L++;
    limitQ = 3LL * (n - 1) - L;
    printf("%d\n", findKingpin(n));
    return 0;
}
