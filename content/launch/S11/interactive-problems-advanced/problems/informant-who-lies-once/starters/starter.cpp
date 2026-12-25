#include <bits/stdc++.h>
using namespace std;

struct Part {
    int l, r, lies;
};
static const int LIMITQ = 26;
static int codeX = 0, lieAt = 0, used = 0;
static vector<Part> truthParts;

vector<Part> keepParts(const vector<Part>& parts, int m, bool yes) {
    vector<Part> out;
    for (const Part& p : parts) {
        if (p.l <= m) {
            int c = p.lies + (yes ? 0 : 1);
            if (c <= 1) out.push_back({p.l, min(p.r, m), c});
        }
        if (p.r > m) {
            int c = p.lies + (yes ? 1 : 0);
            if (c <= 1) out.push_back({max(p.l, m + 1), p.r, c});
        }
    }
    return out;
}

long long weightOf(const vector<Part>& parts, long long rem) {
    long long sum = 0;
    for (const Part& p : parts) sum += (p.r - p.l + 1LL) * (p.lies ? 1 : rem);
    return sum;
}

bool ask(int m) {
    if (used >= LIMITQ) {
        puts("Too many questions");
        exit(0);
    }
    used++;
    bool answer;
    if (codeX) {
        answer = (codeX <= m) != (used == lieAt);
    } else {
        long long rem = max(LIMITQ - used + 1, 1);
        long long wa = weightOf(keepParts(truthParts, m, true), rem);
        long long wb = weightOf(keepParts(truthParts, m, false), rem);
        answer = wa > wb || (wa == wb && lieAt == 1);
    }
    truthParts = keepParts(truthParts, m, answer);
    return answer;
}

int findCode(int n) {
    // TODO: your code here
    return 1;
}

int main() {
    int t;
    if (scanf("%d", &t) != 1) return 0;
    while (t--) {
        int n;
        if (scanf("%d %d %d", &n, &codeX, &lieAt) != 3) return 0;
        used = 0;
        truthParts = {{1, n, 0}};
        int found = findCode(n);
        if (codeX) printf("%d\n", found);
        else puts(truthParts.size() == 1 && truthParts[0].l == found && truthParts[0].r == found ? "sure" : "not sure");
    }
    return 0;
}
