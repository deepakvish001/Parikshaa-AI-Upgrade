#include <iostream>
#include <vector>
using namespace std;

void shelve(vector<vector<int>>& shelves, int r, int code) {
    shelves[r - 1].push_back(code);
}

void takeLast(vector<vector<int>>& shelves, int r) {
    if (!shelves[r - 1].empty()) shelves[r - 1].pop_back();
}

int bookAt(const vector<vector<int>>& shelves, int r, int c) {
    const vector<int>& row = shelves[r - 1];
    if (c > (int)row.size()) return -1;
    return row[c - 1];
}

void shiftShelf(vector<vector<int>>& shelves, int a, int b) {
    if (a == b) return;
    vector<int>& from = shelves[a - 1];
    vector<int>& to = shelves[b - 1];
    while (!from.empty()) {
        to.push_back(from.back());
        from.pop_back();
    }
}

int main() {
    int n, q;
    cin >> n >> q;
    vector<vector<int>> shelves(n);
    while (q--) {
        int kind, r;
        cin >> kind >> r;
        if (kind == 1) {
            int code;
            cin >> code;
            shelve(shelves, r, code);
        } else if (kind == 2) {
            takeLast(shelves, r);
        } else if (kind == 3) {
            int c;
            cin >> c;
            cout << bookAt(shelves, r, c) << '\n';
        } else {
            int b;
            cin >> b;
            shiftShelf(shelves, r, b);
        }
    }
    for (const vector<int>& row : shelves) {
        cout << row.size();
        for (int x : row) cout << ' ' << x;
        cout << '\n';
    }
    return 0;
}
