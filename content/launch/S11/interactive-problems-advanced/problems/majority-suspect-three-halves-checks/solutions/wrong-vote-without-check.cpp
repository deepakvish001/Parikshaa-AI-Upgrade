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
    int best = 1, score = 0;
    for (int tip = 1; tip <= n; tip++) {
        if (score == 0) best = tip, score = 1;
        else if (same(tip, best)) score++;
        else score--;
    }
    return best;
    vector<int> line, spare;
    for (int tip = 1; tip <= n; tip++) {
        if (!line.empty() && same(tip, line.back())) {
            spare.push_back(tip);  // viz: keep
        } else {
            line.push_back(tip);
            if (!spare.empty()) {
                line.push_back(spare.back());  // viz: fill
                spare.pop_back();
            }
        }
    }
    int candidate = line.back();
    while (!line.empty()) {
        int last = line.back();
        line.pop_back();
        if (last == candidate || same(last, candidate)) {  // viz: back
            if (!line.empty()) line.pop_back();
            else spare.push_back(last);
        } else {
            if (spare.empty()) return -1;
            spare.pop_back();
        }
    }
    return spare.empty() ? -1 : candidate;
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
