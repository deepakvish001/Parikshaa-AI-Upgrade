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
    vector<Part> parts{{1, n, 0}};
    int asked = 0;
    while (true) {
        long long alive = 0, clean = 0;
        for (const Part& p : parts) {
            alive += p.r - p.l + 1;
            if (!p.lies) clean += p.r - p.l + 1;
        }
        if (alive <= 1) break;
        long long rem = max(LIMITQ - asked, 1);
        long long total = 0;
        for (const Part& p : parts) total += (p.r - p.l + 1LL) * (p.lies ? 0 : rem + 1);
        if (clean == 0) total = alive;
        else total = clean * rem;
        long long doneClean = 0, doneLied = 0;
        int m = 1;
        for (const Part& p : parts) {
            long long length = p.r - p.l + 1;
            long long step = p.lies ? 1 : rem - 1;
            long long before = doneClean * rem + doneLied + (clean - doneClean);
            if (2 * (before + length * step) >= total) {
                long long k = 1;
                if (step) k = max(1LL, (total - 2 * before + 2 * step - 1) / (2 * step));
                long long yes = before + k * step;
                m = p.l + k - 1;
                if (m > 1 && llabs(2 * (yes - step) - total) <= llabs(2 * yes - total)) m--;
                break;
            }
            (p.lies ? doneLied : doneClean) += length;
        }
        bool answer = ask(m);  // viz: ask
        parts = keepParts(parts, m, answer);
        asked++;
    }
    return parts[0].l;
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
