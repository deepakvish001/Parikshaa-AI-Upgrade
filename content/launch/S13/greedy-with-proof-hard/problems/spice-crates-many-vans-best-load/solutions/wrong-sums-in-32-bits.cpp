#include <bits/stdc++.h>
using namespace std;

struct Kind {
    int size;  // size number, from 1
    long long value, many;
};

// Return the largest total earning.
long long bestLoad(const vector<int>& sizes, const vector<Kind>& kinds, const vector<int>& vans) {
    int z = sizes.size();
    vector<long long> places(z, 0);
    for (int room : vans)
        for (int g = z - 1; g >= 0; g--) {
            places[g] += room / sizes[g];
            room %= sizes[g];
        }
    typedef pair<long long, long long> Run;  // value, how many
    vector<vector<Run>> own(z);
    for (const Kind& k : kinds) own[k.size - 1].push_back({k.value, k.many});
    unsigned int total = 0;
    vector<Run> bundles;
    for (int g = 0; g < z; g++) {
        vector<Run> runs = bundles;
        runs.insert(runs.end(), own[g].begin(), own[g].end());
        sort(runs.rbegin(), runs.rend());
        long long room = places[g], ratio = g + 1 < z ? sizes[g + 1] / sizes[g] : 1;
        bundles.clear();
        long long filled = 0, worth = 0;  // the bundle that is not full yet
        for (auto [value, many] : runs) {
            long long taken = min(many, room);
            room -= taken;
            total += taken * value;  // viz: load
            many -= taken;
            if (filled > 0 && many > 0) {
                long long part = min(many, ratio - filled);
                filled += part;
                worth += part * value;
                many -= part;
                if (filled == ratio) {
                    bundles.push_back({worth, 1});
                    filled = worth = 0;
                }
            }
            if (many >= ratio) {
                bundles.push_back({value * ratio, many / ratio});
                many %= ratio;
            }
            if (many > 0) {
                filled = many;
                worth = many * value;
            }
        }
        if (filled > 0) bundles.push_back({worth, 1});
    }
    return total;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int z, n, m;
    cin >> z >> n >> m;
    vector<int> sizes(z), vans(m);
    vector<Kind> kinds(n);
    for (int& s : sizes) cin >> s;
    for (Kind& k : kinds) cin >> k.size >> k.value >> k.many;
    for (int& w : vans) cin >> w;
    cout << bestLoad(sizes, kinds, vans) << '\n';
    return 0;
}
