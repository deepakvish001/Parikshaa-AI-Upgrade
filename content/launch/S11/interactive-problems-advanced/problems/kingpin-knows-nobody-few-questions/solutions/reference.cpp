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
    vector<int> line(n);
    for (int i = 0; i < n; i++) line[i] = i + 1;
    vector<int> outBy(n + 1, 0);
    vector<char> knew(n + 1, 0);
    size_t head = 0;
    while (line.size() - head > 1) {
        int a = line[head++];
        int b = line[head++];
        int w = a, lost = b;
        if (ask(a, b)) {
            w = b;
            lost = a;
            knew[lost] = 1;
        }
        outBy[lost] = w;
        line.push_back(w);  // viz: match
    }
    int k = line[head];
    for (int x = 1; x <= n; x++) {
        if (x == k) continue;
        bool met = outBy[x] == k;  // viz: check
        if (!(met && !knew[x]) && ask(k, x)) return -1;
        if (!(met && knew[x]) && !ask(x, k)) return -1;
    }
    return k;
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
