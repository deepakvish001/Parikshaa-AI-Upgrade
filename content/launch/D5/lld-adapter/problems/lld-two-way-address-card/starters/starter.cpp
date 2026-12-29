#include <bits/stdc++.h>
using namespace std;

struct OldAddress {
    virtual ~OldAddress() = default;
    virtual string line1() const = 0;
    virtual string line2() const = 0;
    virtual void setLines(const string& line1, const string& line2) = 0;
};

struct NewAddress {
    virtual ~NewAddress() = default;
    virtual string house() const = 0;
    virtual string street() const = 0;
    virtual string town() const = 0;
    virtual int pin() const = 0;
    virtual bool change(const string& field, const string& value) = 0;
};

class TwoWayAddress : public OldAddress, public NewAddress {
public:
    explicit TwoWayAddress(shared_ptr<OldAddress> card) {} // TODO
    string line1() const override { return ""; }
    string line2() const override { return ""; }
    void setLines(const string& line1, const string& line2) override {}
    string house() const override { return ""; }
    string street() const override { return ""; }
    string town() const override { return ""; }
    int pin() const override { return 0; }
    bool change(const string& field, const string& value) override { return false; }
};

// ---- The program around your classes. ----
struct PaperCard : OldAddress {
    string first, second;
    int writes = 0;
    PaperCard(const string& line1, const string& line2) : first(line1), second(line2) {}
    string line1() const override { return first; }
    string line2() const override { return second; }
    void setLines(const string& line1, const string& line2) override {
        first = line1;
        second = line2;
        writes++;
    }
};

string oldOffice(const OldAddress& a) { return a.line1() + " " + a.line2(); }

string newOffice(const NewAddress& a) {
    return a.house() + " " + a.street() + " " + a.town() + " " + to_string(a.pin());
}

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<PaperCard>> papers;
    map<string, shared_ptr<TwoWayAddress>> cards;
    while (q--) {
        string name, who, a, b;
        cin >> name >> who;
        if (name == "card" || name == "change" || name == "lines" || name == "paper") cin >> a >> b;
        if (name == "card") {
            papers[who] = make_shared<PaperCard>(a, b);
            cards[who] = make_shared<TwoWayAddress>(papers[who]);
        } else if (name == "old") cout << oldOffice(*cards[who]) << "\n";
        else if (name == "new") cout << newOffice(*cards[who]) << "\n";
        else if (name == "change") cout << (cards[who]->change(a, b) ? "ok" : "refused") << "\n";
        else if (name == "lines") cards[who]->setLines(a, b);
        else if (name == "paper") {
            papers[who]->first = a;
            papers[who]->second = b;
        } else if (name == "wrap") cards[who] = make_shared<TwoWayAddress>(cards[who]);
        else cout << papers[who]->writes << "\n";
    }
}
