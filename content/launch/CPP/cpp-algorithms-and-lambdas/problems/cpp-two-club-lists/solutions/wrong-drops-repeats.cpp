#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>
using namespace std;

struct Lists {
    vector<int> either, both, onlyDrama, unmatched;
};

Lists compareLists(vector<int> drama, vector<int> music) {
    sort(drama.begin(), drama.end());
    sort(music.begin(), music.end());
    drama.erase(unique(drama.begin(), drama.end()), drama.end());
    music.erase(unique(music.begin(), music.end()), music.end());
    Lists r;
    set_union(drama.begin(), drama.end(), music.begin(), music.end(), back_inserter(r.either));
    set_intersection(drama.begin(), drama.end(), music.begin(), music.end(), back_inserter(r.both));
    set_difference(drama.begin(), drama.end(), music.begin(), music.end(), back_inserter(r.onlyDrama));
    set_symmetric_difference(drama.begin(), drama.end(), music.begin(), music.end(), back_inserter(r.unmatched));
    return r;
}

void show(const vector<int>& v) {
    long long sum = 0;
    for (int x : v) sum += x;
    cout << v.size() << ' ' << sum << '\n';
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n, m;
    cin >> n >> m;
    vector<int> drama(n), music(m);
    for (int& x : drama) cin >> x;
    for (int& x : music) cin >> x;
    Lists r = compareLists(drama, music);
    show(r.either);
    show(r.both);
    show(r.onlyDrama);
    show(r.unmatched);
    return 0;
}
