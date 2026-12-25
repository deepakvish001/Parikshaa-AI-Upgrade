#include <bits/stdc++.h>
using namespace std;

struct Kitty {
    struct Bill {
        int payer;
        long long amount;
        vector<int> who;
        vector<long long> share;
        vector<int> extra;
        bool alive;
    };
    unordered_map<string, int> index;
    vector<string> names;
    vector<long long> balance;
    vector<int> carried;
    vector<Bill> bills;

    string add(const string& name) {
        if (index.count(name)) return "ERROR exists";
        index[name] = names.size();
        names.push_back(name);
        balance.push_back(0);
        carried.push_back(0);
        return "OK";
    }

    string bill(const string& payer, long long amount, const vector<string>& people) {
        if (!index.count(payer)) return "ERROR unknown";
        vector<int> who;
        for (const string& p : people) {
            if (!index.count(p)) return "ERROR unknown";
            who.push_back(index[p]);
        }
        vector<int> order = who;
        sort(order.begin(), order.end(), [&](int a, int b) { return carried[a] != carried[b] ? carried[a] < carried[b] : a < b; });
        if (adjacent_find(order.begin(), order.end()) != order.end()) return "ERROR repeat";
        long long k = who.size(), base = amount / k;
        vector<int> extra(order.begin(), order.begin() + amount % k);
        Bill b{index[payer], amount, who, {}, extra, true};
        balance[b.payer] += amount;
        string line = "BILL " + to_string(bills.size() + 1);
        for (int m : who) {
            long long share = base + (std::find(extra.begin(), extra.end(), m) != extra.end() ? 1 : 0);
            balance[m] -= share;  // viz: share
            b.share.push_back(share);
            line += " " + to_string(share);
        }
        for (int m : extra) carried[m]++;
        bills.push_back(b);
        return line;
    }

    string cancel(int id) {
        if (id > (int)bills.size() || !bills[id - 1].alive) return "ERROR no_bill";
        Bill& b = bills[id - 1];
        b.alive = false;
        balance[b.payer] -= b.amount;
        for (size_t i = 0; i < b.who.size(); i++) balance[b.who[i]] += b.share[i];
        for (int m : b.extra) carried[m]--;
        return "OK";
    }

    string pay(const string& a, const string& b, long long x) {
        if (!index.count(a) || !index.count(b)) return "ERROR unknown";
        int i = index[a], j = index[b];
        if (i == j || -balance[i] < x || balance[j] < x) return "ERROR not_allowed";
        balance[i] += x;
        balance[j] -= x;
        return "OK";
    }

    string balanceOf(const string& name) {
        if (!index.count(name)) return "ERROR unknown";
        return to_string(balance[index[name]]);
    }

    string top() {
        long long worst = 0;
        int who = -1;
        for (size_t i = 0; i < names.size(); i++)
            if (balance[i] < worst) {
                worst = balance[i];
                who = i;
            }
        return who < 0 ? "NONE" : names[who] + " " + to_string(-worst);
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
