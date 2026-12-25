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
    // TODO: your code here
    return 1;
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
