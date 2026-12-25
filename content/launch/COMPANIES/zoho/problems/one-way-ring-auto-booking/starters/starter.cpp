#include <bits/stdc++.h>
using namespace std;

class AutoStand {
    // add your own fields

public:
    AutoStand(int size, int wait, const vector<int>& stops) {
        // TODO: your code here
    }

    string book(long long t, int start, int end) {
        // TODO: your code here
        return "";
    }

    string where(long long t, int a) {
        // TODO: your code here
        return "";
    }

    string earn(int a) {
        // TODO: your code here
        return "";
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s, k, w, q;
    cin >> s >> k >> w >> q;
    vector<int> stops(k);
    for (int& x : stops) cin >> x;
    AutoStand app(s, w, stops);
    while (q--) {
        string command;
        cin >> command;
        if (command == "BOOK") {
            long long t;
            int start, end;
            cin >> t >> start >> end;
            cout << app.book(t, start, end) << '\n';
        } else if (command == "WHERE") {
            long long t;
            int a;
            cin >> t >> a;
            cout << app.where(t, a) << '\n';
        } else {
            int a;
            cin >> a;
            cout << app.earn(a) << '\n';
        }
    }
    return 0;
}
