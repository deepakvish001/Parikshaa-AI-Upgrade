#include <iostream>
#include <string>
#include <vector>
using namespace std;

// Write const string& longerName(const string& a, const string& b) here.
const string& longerName(const string& a, const string& b) {
    return a;
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<string> input(n);
    for (string& s : input) cin >> s;
    const vector<string> names = input;
    while (q--) {
        int i, j;
        cin >> i >> j;
        const string& best = longerName(names[i - 1], names[j - 1]);
        int where = &best == &names[i - 1] ? i : &best == &names[j - 1] ? j : 0;
        cout << where << ' ' << best << '\n';
    }
    return 0;
}
