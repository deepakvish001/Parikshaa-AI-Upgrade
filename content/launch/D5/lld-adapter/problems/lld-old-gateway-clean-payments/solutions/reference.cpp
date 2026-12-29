#include <bits/stdc++.h>
using namespace std;

struct Payments {
    virtual ~Payments() = default;
    virtual string pay(const string& order, int rupees) = 0;
    virtual int collected() const = 0;
};

// The old class. Paise as 8 digits go in, a code comes out.
struct OldGateway {
    int paise, busy = 0;
    bool fault = false;
    set<string> done;
    vector<string> calls;

    explicit OldGateway(int balance) : paise(balance * 100) {}

    string doTxn(const string& amount, const string& order) {
        calls.push_back(amount + ":" + order);
        if (busy > 0) {
            busy--;
            return "91";
        }
        if (fault) {
            fault = false;
            return "05";
        }
        if (amount.size() != 8) return "30";
        if (done.count(order)) return "94";
        int cost = stoi(amount);
        if (cost > paise) return "51";
        paise -= cost;
        done.insert(order);
        return "00";
    }
};

class GatewayPayments : public Payments {
    shared_ptr<OldGateway> gateway;
    int sum = 0;

    static string wordFor(const string& code) {
        static const map<string, string> words = {
            {"00", "paid"}, {"51", "no-money"}, {"94", "already-paid"}, {"91", "try-later"}};
        auto it = words.find(code);
        return it == words.end() ? "failed" : it->second;
    }

public:
    explicit GatewayPayments(shared_ptr<OldGateway> gateway) : gateway(move(gateway)) {}

    string pay(const string& order, int rupees) override {
        if (rupees < 1 || rupees > 99999) return "bad-amount";
        string amount = to_string(rupees * 100);
        amount = string(8 - amount.size(), '0') + amount;
        string code = "91";
        for (int call = 0; call < 3 && code == "91"; call++) code = gateway->doTxn(amount, order);
        if (code == "00") sum += rupees;
        return wordFor(code);
    }

    int collected() const override { return sum; }
};

// ---- The program around your classes. ----
int main() {
    int q, a;
    cin >> q;
    map<string, shared_ptr<OldGateway>> gateways;
    map<string, unique_ptr<Payments>> shops;
    while (q--) {
        string name, shop, order;
        cin >> name >> shop;
        if (name == "shop") {
            cin >> a;
            gateways[shop] = make_shared<OldGateway>(a);
            shops[shop] = make_unique<GatewayPayments>(gateways[shop]);
        } else if (name == "pay") {
            cin >> order >> a;
            cout << shops[shop]->pay(order, a) << "\n";
        } else if (name == "busy") cin >> gateways[shop]->busy;
        else if (name == "fault") gateways[shop]->fault = true;
        else if (name == "collected") cout << shops[shop]->collected() << "\n";
        else {
            auto& calls = gateways[shop]->calls;
            if (calls.empty()) cout << "-";
            for (size_t i = 0; i < calls.size(); i++) cout << (i ? " " : "") << calls[i];
            cout << "\n";
            calls.clear();
        }
    }
}
