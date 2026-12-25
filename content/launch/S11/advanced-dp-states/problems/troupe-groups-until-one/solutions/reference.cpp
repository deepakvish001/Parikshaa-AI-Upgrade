#include <bits/stdc++.h>
using namespace std;

static int total_actors, cnt[41];
static unsigned long long salt[41];
static unordered_map<unsigned long long, double> memo;

static double solve(int groups, unsigned long long key) {
    if (groups == 1) return 0.0;
    auto it = memo.find(key);
    if (it != memo.end()) return it->second;
    int n = total_actors, useful = n * n;
    for (int s = 1; s <= n; s++) useful -= cnt[s] * s * s;
    useful /= 2;
    double later = 0.0;
    for (int x = 1; x <= n; x++) {
        if (!cnt[x]) continue;
        for (int y = x; x + y <= n; y++) {
            long long ways = x == y ? cnt[x] * (cnt[x] - 1) / 2 : cnt[x] * cnt[y];
            if (!ways) continue;
            cnt[x]--, cnt[y]--, cnt[x + y]++;
            later += (double)(ways * x * y) * solve(groups - 1, key - salt[x] - salt[y] + salt[x + y]);  // viz: merge
            cnt[x]++, cnt[y]++, cnt[x + y]--;
        }
    }
    double result = (n * (n - 1) / 2 + later) / useful;  // viz: done
    memo[key] = result;
    return result;
}

double expectedEvenings(const vector<int>& sizes) {
    mt19937_64 random(12345);
    unsigned long long key = 0;
    for (int s = 1; s <= 40; s++) salt[s] = random();
    for (int s : sizes) total_actors += s, cnt[s]++, key += salt[s];
    return solve((int)sizes.size(), key);
}

int main() {
    int k;
    cin >> k;
    vector<int> sizes(k);
    for (int& s : sizes) cin >> s;
    printf("%.9f\n", expectedEvenings(sizes));
    return 0;
}
