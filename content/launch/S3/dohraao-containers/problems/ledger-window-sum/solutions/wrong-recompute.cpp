#include <bits/stdc++.h>
using namespace std;

// Bug (too slow): keeps the deque right but adds up all entries on the screen again for every
// total, O(k) per total. With k = 8 * 10^4 entries on the screen and 8 * 10^4 total lines,
// that is 6.4 * 10^9 additions.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    deque<long long> book;
    string out, op;
    for (int i = 0; i < q; i++) {
        cin >> op;
        if (op == "pay") {
            long long x;
            cin >> x;
            book.push_back(x);
            if ((int)book.size() > k) book.pop_front();
        } else if (op == "undo") {
            if (!book.empty()) book.pop_back();
        } else {
            long long sum = 0;
            for (long long v : book) sum += v;
            out += to_string(sum) + '\n';
        }
    }
    cout << out;
    return 0;
}
