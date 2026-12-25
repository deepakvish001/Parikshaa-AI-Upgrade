#include <bits/stdc++.h>
using namespace std;

struct Kitty {

    string add(const string& name) {
        // TODO: your code here
        return "";
    }

    string bill(const string& payer, long long amount, const vector<string>& people) {
        // TODO: your code here
        return "";
    }

    string cancel(int id) {
        // TODO: your code here
        return "";
    }

    string pay(const string& a, const string& b, long long x) {
        // TODO: your code here
        return "";
    }

    string balanceOf(const string& name) {
        // TODO: your code here
        return "";
    }

    string top() {
        // TODO: your code here
        return "";
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Kitty kitty;
    while (q--) {
        string command, a, b;
        long long x;
        cin >> command;
        if (command == "ADD") {
            cin >> a;
            cout << kitty.add(a) << '\n';
        } else if (command == "BILL") {
            int k;
            cin >> a >> x >> k;
            vector<string> people(k);
            for (auto& p : people) cin >> p;
            cout << kitty.bill(a, x, people) << '\n';
        } else if (command == "CANCEL") {
            int id;
            cin >> id;
            cout << kitty.cancel(id) << '\n';
        } else if (command == "PAY") {
            cin >> a >> b >> x;
            cout << kitty.pay(a, b, x) << '\n';
        } else if (command == "BALANCE") {
            cin >> a;
            cout << kitty.balanceOf(a) << '\n';
        } else {
            cout << kitty.top() << '\n';
        }
    }
    return 0;
}
