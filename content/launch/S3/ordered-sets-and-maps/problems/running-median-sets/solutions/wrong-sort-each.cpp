#include <bits/stdc++.h>
using namespace std;

// WRONG (too slow): keeps the book in a plain vector and sorts a copy for every median.
// Correct answers, but 5 * 10^4 values and 5 * 10^4 medians are 5 * 10^4 sorts of
// 5 * 10^4 values: about 4 * 10^10 steps.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<int> book;
    string out, op;
    for (int k = 0; k < q; k++) {
        cin >> op;
        if (op == "median") {
            if (book.empty()) {
                out += "EMPTY\n";
            } else {
                vector<int> s = book;
                sort(s.begin(), s.end());
                out += to_string(s[(s.size() - 1) / 2]) + '\n';
            }
            continue;
        }
        int x;
        cin >> x;
        if (op == "add") {
            book.push_back(x);
        } else {
            auto it = find(book.begin(), book.end(), x);
            *it = book.back();
            book.pop_back();
        }
    }
    cout << out;
    return 0;
}
