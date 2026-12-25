#include <algorithm>
#include <iostream>
#include <iterator>
#include <vector>
using namespace std;

struct Lists {
    vector<int> either, both, onlyDrama, unmatched;
};

// Return the four lists, each sorted.
Lists compareLists(vector<int> drama, vector<int> music) {
    Lists r;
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
