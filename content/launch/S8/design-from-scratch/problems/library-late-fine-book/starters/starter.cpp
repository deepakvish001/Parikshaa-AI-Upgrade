#include <bits/stdc++.h>
using namespace std;

class FineBook {

public:
    int put(int code, int fine) {
        return -1;
    }
    int get(int code) {
        return -1;
    }
    int remove(int code) {
        return -1;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    FineBook book;
    while (q--) {
        string op;
        int code, fine;
        cin >> op >> code;
        if (op == "put") {
            cin >> fine;
            cout << book.put(code, fine) << '\n';
        } else if (op == "get") {
            cout << book.get(code) << '\n';
        } else {
            cout << book.remove(code) << '\n';
        }
    }
    return 0;
}
