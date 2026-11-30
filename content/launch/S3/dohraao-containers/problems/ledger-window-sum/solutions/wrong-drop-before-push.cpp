#include <bits/stdc++.h>
using namespace std;

// Bug: drops the oldest entry BEFORE pushing, and only when the screen already holds more than
// k entries. After the push the screen holds k + 1 entries: with k = 3, pays of 5, 8, 2 and 10
// leave 5 8 2 10 (sum 25) instead of 8 2 10 (sum 20).
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    deque<long long> book;
    long long sum = 0;
    string out, op;
    for (int i = 0; i < q; i++) {
        cin >> op;
        if (op == "pay") {
            long long x;
            cin >> x;
            if ((int)book.size() > k) {
                sum -= book.front();
                book.pop_front();
            }
            book.push_back(x);
            sum += x;
        } else if (op == "undo") {
            if (!book.empty()) {
                sum -= book.back();
                book.pop_back();
            }
        } else {
            out += to_string(sum) + '\n';
        }
    }
    cout << out;
    return 0;
}
