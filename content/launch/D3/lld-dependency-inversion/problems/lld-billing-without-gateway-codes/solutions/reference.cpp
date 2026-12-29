#include <bits/stdc++.h>
using namespace std;

enum class PayResult { PAID, TRY_LATER, REFUSED };

struct PaymentGate {
    virtual ~PaymentGate() = default;
    virtual PayResult pay(const string& bill, long long amount) = 0;
};

struct SwiftPay {
    virtual ~SwiftPay() = default;
    virtual int charge(const string& ref, long long paise) = 0;
};

struct BankPost {
    virtual ~BankPost() = default;
    virtual string post(long long rupees, const string& ref) = 0;
};

class SwiftPayGate : public PaymentGate {
    shared_ptr<SwiftPay> api;

public:
    explicit SwiftPayGate(shared_ptr<SwiftPay> api) : api(move(api)) {}
    PayResult pay(const string& bill, long long amount) override {
        int code = api->charge(bill, amount * 100);
        if (code == 0) return PayResult::PAID;
        return code == 91 || code == 96 ? PayResult::TRY_LATER : PayResult::REFUSED;
    }
};

class BankPostGate : public PaymentGate {
    shared_ptr<BankPost> api;

public:
    explicit BankPostGate(shared_ptr<BankPost> api) : api(move(api)) {}
    PayResult pay(const string& bill, long long amount) override {
        string word = api->post(amount, bill);
        if (word == "done") return PayResult::PAID;
        return word == "busy" || word == "offline" ? PayResult::TRY_LATER : PayResult::REFUSED;
    }
};

class Billing {
    shared_ptr<PaymentGate> gate;
    set<string> paid;
    long long sum = 0;

public:
    explicit Billing(shared_ptr<PaymentGate> gate) : gate(move(gate)) {}
    string charge(const string& bill, long long amount) {
        if (paid.count(bill)) return "already";
        for (int turn = 0; turn < 3; turn++) {
            PayResult result = gate->pay(bill, amount);
            if (result == PayResult::PAID) {
                paid.insert(bill);
                sum += amount;
                return "paid";
            }
            if (result == PayResult::REFUSED) return "refused";
        }
        return "later";
    }
    long long collected() const { return sum; }
};

// ---- The program around your classes. ----
deque<string> answers;

string answer(const string& usual) {
    if (answers.empty()) return usual;
    string word = answers.front();
    answers.pop_front();
    return word;
}

struct SwiftLine : SwiftPay {
    int charge(const string& ref, long long paise) override {
        int code = stoi(answer("0"));
        cout << "swift " << ref << " " << paise << ": " << code << "\n";
        return code;
    }
};

struct BankLine : BankPost {
    string post(long long rupees, const string& ref) override {
        string word = answer("done");
        cout << "bank " << rupees << " " << ref << ": " << word << "\n";
        return word;
    }
};

struct CashDesk : PaymentGate {
    PayResult pay(const string& bill, long long amount) override {
        string word = answer("paid");
        cout << "cash " << bill << " " << amount << ": " << word << "\n";
        return word == "paid" ? PayResult::PAID : word == "later" ? PayResult::TRY_LATER : PayResult::REFUSED;
    }
};

int main() {
    int q;
    cin >> q;
    unique_ptr<Billing> billing;
    while (q--) {
        string name, word;
        long long number;
        cin >> name;
        if (name == "use") {
            cin >> word;
            answers.clear();
            shared_ptr<PaymentGate> gate;
            if (word == "swift") gate = make_shared<SwiftPayGate>(make_shared<SwiftLine>());
            else if (word == "bank") gate = make_shared<BankPostGate>(make_shared<BankLine>());
            else gate = make_shared<CashDesk>();
            billing = make_unique<Billing>(gate);
        } else if (name == "next") {
            cin >> number;
            while (number--) { cin >> word; answers.push_back(word); }
        } else if (name == "charge") {
            cin >> word >> number;
            string said = billing->charge(word, number);
            cout << said << "\n";
        } else {
            cout << billing->collected() << "\n";
        }
    }
}
