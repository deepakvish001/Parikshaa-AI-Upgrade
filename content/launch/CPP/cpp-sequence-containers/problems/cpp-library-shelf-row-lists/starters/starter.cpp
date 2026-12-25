#include <iostream>
#include <vector>
using namespace std;

void shelve(vector<vector<int>>& shelves, int r, int code) {
    // TODO: your code here
}

void takeLast(vector<vector<int>>& shelves, int r) {
    // TODO: your code here
}

int bookAt(const vector<vector<int>>& shelves, int r, int c) {
    // TODO: your code here
    return 0;
}

void shiftShelf(vector<vector<int>>& shelves, int a, int b) {
    // TODO: your code here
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
