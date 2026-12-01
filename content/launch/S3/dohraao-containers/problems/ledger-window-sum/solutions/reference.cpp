#include <bits/stdc++.h>
using namespace std;

// deque<long long> holds the entries on the screen, oldest at the front. pay pushes at the
// back and, if the screen now holds more than k entries, pops the front; undo pops the back.
// sum follows every change, so total is O(1). k * 10^9 can reach 2 * 10^14: long long.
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
            book.push_back(x);
            sum += x;                                                          // viz: pay
            if ((int)book.size() > k) {     // push first, then drop: k entries stay
                sum -= book.front();
                book.pop_front();                                              // viz: drop
            }
        } else if (op == "undo") {
            if (!book.empty()) {
                sum -= book.back();
                book.pop_back();                                               // viz: undo
            }
        } else {
            out += to_string(sum) + '\n';                                      // viz: total
        }
    }
    cout << out;
    return 0;
}
