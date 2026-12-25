#include <algorithm>
#include <iostream>
#include <string>
using namespace std;

string pressButton(string code, long long k, long long& wraps) {
    sort(code.begin(), code.end());
    const string start = code;
    long long round = 0;
    do {
        next_permutation(code.begin(), code.end());
        round++;
    } while (code != start);
    wraps = k / round;
    for (long long i = 0; i < k % round; i++) {
        if (!next_permutation(code.begin(), code.end())) wraps++;
    }
    return code;
}

int main() {
    int t;
    cin >> t;
    while (t--) {
        string code;
        long long k, wraps = 0;
        cin >> code >> k;
        string shown = pressButton(code, k, wraps);
        cout << shown << ' ' << wraps << '\n';
    }
    return 0;
}
