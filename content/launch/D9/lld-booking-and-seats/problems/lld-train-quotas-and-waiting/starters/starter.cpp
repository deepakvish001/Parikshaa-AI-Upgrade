#include <bits/stdc++.h>
using namespace std;

struct QuotaRule {
    virtual ~QuotaRule() = default;
    virtual bool allows(int age, bool woman) const = 0;
};

struct Notice {
    virtual ~Notice() = default;
    virtual void movedUp(int ticket, int seat) = 0;
};

class Train {
public:
    explicit Train(shared_ptr<Notice> notice) {} // TODO
    bool addQuota(const string& name, int seats, int longest, shared_ptr<QuotaRule> rule) { return false; }
    int book(const string& quota, int age, bool woman) { return 0; }
    bool cancel(int ticket) { return false; }
    bool makeChart() { return false; }
    string status(int ticket) const { return ""; }
    vector<int> seats() const { return {}; }
};

// ---- The program around your classes. ----
struct All : QuotaRule {
    bool allows(int, bool) const override { return true; }
};

struct Women : QuotaRule {
    bool allows(int, bool woman) const override { return woman; }
};

struct FromAge : QuotaRule {
    int least;
    explicit FromAge(int least) : least(least) {}
    bool allows(int age, bool) const override { return age >= least; }
};

struct Printer : Notice {
    void movedUp(int ticket, int seat) override { cout << "up " << ticket << " " << seat << "\n"; }
};

int main() {
    int q;
    cin >> q;
    Train train(make_shared<Printer>());
    auto word = [](bool ok) { return ok ? "yes" : "no"; };
    while (q--) {
        string name, who, kind;
        int a, b;
        cin >> name;
        if (name == "quota") {
            cin >> who >> a >> b >> kind;
            shared_ptr<QuotaRule> rule;
            if (kind == "all") rule = make_shared<All>();
            else if (kind == "women") rule = make_shared<Women>();
            else {
                int least;
                cin >> least;
                rule = make_shared<FromAge>(least);
            }
            bool ok = train.addQuota(who, a, b, rule);
            cout << word(ok) << "\n";
        } else if (name == "book") {
            cin >> who >> a >> kind;
            cout << train.book(who, a, kind == "w") << "\n";
        } else if (name == "cancel") {
            cin >> a;
            bool ok = train.cancel(a);
            cout << word(ok) << "\n";
        } else if (name == "chart") {
            bool ok = train.makeChart();
            cout << word(ok) << "\n";
        } else if (name == "status") {
            cin >> a;
            cout << train.status(a) << "\n";
        } else {
            vector<int> row = train.seats();
            for (size_t i = 0; i < row.size(); i++) cout << (i ? " " : "") << row[i];
            cout << (row.empty() ? "-\n" : "\n");
        }
    }
}
