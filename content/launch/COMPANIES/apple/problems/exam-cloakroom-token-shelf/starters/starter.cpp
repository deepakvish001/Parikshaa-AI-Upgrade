#include <bits/stdc++.h>
using namespace std;

class Cloakroom {
// your fields here
public:
    Cloakroom(int capacity) {}
    string put(int t, int token, int bag, int d) {
        // TODO: your code here
        return "OK";
    }
    string get(int t, int token) {
        // TODO: your code here
        return "NONE";
    }
    string take(int t, int token) {
        // TODO: your code here
        return "NONE";
    }
    int count(int t) {
        // TODO: your code here
        return 0;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int size, q;
    cin >> size >> q;
    Cloakroom room(size);
    while (q--) {
        string op;
        int t, token;
        cin >> op >> t;
        if (op == "COUNT") {
            cout << room.count(t) << '\n';
            continue;
        }
        cin >> token;
        if (op == "PUT") {
            int bag, d;
            cin >> bag >> d;
            cout << room.put(t, token, bag, d) << '\n';
        } else if (op == "GET") {
            cout << room.get(t, token) << '\n';
        } else {
            cout << room.take(t, token) << '\n';
        }
    }
    return 0;
}
