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
    Lists r;
    set_union(drama.begin(), drama.end(), music.begin(), music.end(), back_inserter(r.either));
    vector<char> used(music.size(), 0);
    for (int x : drama) {
        for (size_t j = 0; j < music.size(); j++) {
            if (!used[j] && music[j] == x) {
                used[j] = 1;
                r.both.push_back(x);
                break;
            }
        }
    }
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
