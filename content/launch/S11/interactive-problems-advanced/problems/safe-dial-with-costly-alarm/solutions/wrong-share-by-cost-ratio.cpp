#include <bits/stdc++.h>
using namespace std;

static long long codeX = 0;
static int costTrue = 0, costFalse = 0, spent = 0, limitQ = 0;

bool ask(long long y) {
    bool answer = codeX <= y;
    spent += answer ? costTrue : costFalse;
    if (spent > limitQ) {
        puts("Too many questions");
        exit(0);
    }
    return answer;
}

long long findCode(long long n, int a, int b, int budget) {
    vector<long long> room(budget + 1, 1);
    for (int c = max(a, b); c <= budget; c++) room[c] = min(n, room[c - a] + room[c - b]);
    long long lo = 1, hi = n;
    int left = budget;
    while (lo < hi) {
        long long take = room[left - a];
        long long mid = lo + (long long)((double)(hi - lo) * b / (a + b));  // viz: split
        if (ask(mid)) {
            hi = mid;
            left -= a;
        } else {
            lo = mid + 1;
            left -= b;
        }
    }
    return lo;
}

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        long long n;
        if (scanf("%lld %d %d %d %lld", &n, &costTrue, &costFalse, &limitQ, &codeX) != 5) return 0;
        spent = 0;
        printf("%lld\n", findCode(n, costTrue, costFalse, limitQ));
    }
    return 0;
}
