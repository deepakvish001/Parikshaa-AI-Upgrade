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
    shared_ptr<OldAddress> card;

    // House, street, town and pin as the card holds them now.
    vector<string> parts() const {
        string first = card->line1(), second = card->line2();
        size_t comma = first.find(','), dash = second.rfind('-');
        string town = second.substr(0, dash);
        for (char& c : town) c = (char)tolower(c);
        return {first.substr(0, comma), first.substr(comma + 1), town, second.substr(dash + 1)};
    }

    static bool goodPin(const string& value) {
        return value.size() == 6 && value[0] != '0' && value.find_first_not_of("0123456789") == string::npos;
    }

public:
    explicit TwoWayAddress(shared_ptr<OldAddress> card) : card(move(card)) {}

    string line1() const override { return card->line1(); }
    string line2() const override { return card->line2(); }
    void setLines(const string& line1, const string& line2) override { card->setLines(line1, line2); }

    string house() const override { return parts()[0]; }
    string street() const override { return parts()[1]; }
    string town() const override { return parts()[2]; }
    int pin() const override { return stoi(parts()[3]); }

    bool change(const string& field, const string& value) override {
        static const vector<string> fields = {"house", "street", "town", "pin"};
        size_t at = find(fields.begin(), fields.end(), field) - fields.begin();
        if (at == fields.size() || (field == "pin" && !goodPin(value))) return false;
        vector<string> p = parts();
        p[at] = value;
        for (char& c : p[2]) c = (char)toupper(c);
        setLines(p[0] + "," + p[1], p[2] + "-" + p[3]);
        return true;
    }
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
