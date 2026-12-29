#include <bits/stdc++.h>
using namespace std;

struct CanPrint {
    virtual ~CanPrint() = default;
    virtual string printPage(const string& page) = 0;
};

struct CanScan {
    virtual ~CanScan() = default;
    virtual string scanPage(const string& page) = 0;
};

struct CanFax {
    virtual ~CanFax() = default;
    virtual string faxPage(const string& page, const string& number) = 0;
};

// The old wide interface: print, scan and fax.
struct Machine : CanPrint, CanScan, CanFax {};

class SimplePrinter : public Machine {
    string name;

public:
    explicit SimplePrinter(string name) : name(move(name)) {}
    string printPage(const string& page) override { return name + " printed " + page; }
    string scanPage(const string& page) override { return ""; }  // this machine cannot scan
    string faxPage(const string& page, const string& number) override { return ""; }  // cannot fax
};

class CopyMachine : public Machine {
public:
    explicit CopyMachine(string name) {}  // TODO
    string printPage(const string& page) override { return ""; }
    string scanPage(const string& page) override { return ""; }
    string faxPage(const string& page, const string& number) override { return ""; }
};

class OfficeMachine : public Machine {
    string name;
    int scans = 0;

public:
    explicit OfficeMachine(string name) : name(move(name)) {}
    string printPage(const string& page) override { return name + " printed " + page; }
    string scanPage(const string& page) override { return name + " scan " + to_string(++scans) + " " + page; }
    string faxPage(const string& page, const string& number) override { return name + " sent " + page + " to " + number; }
};

// ---- The program around your classes. ----
struct Slot {
    shared_ptr<CanPrint> p;
    shared_ptr<CanScan> s;
    shared_ptr<CanFax> f;
};

template <class T>
Slot look(shared_ptr<T> m) {
    return {dynamic_pointer_cast<CanPrint>(m), dynamic_pointer_cast<CanScan>(m), dynamic_pointer_cast<CanFax>(m)};
}

int main() {
    int q;
    cin >> q;
    map<string, Slot> machines;
    while (q--) {
        string what, name, page, number;
        cin >> what >> name;
        Slot& m = machines[name];
        if (what == "simple") m = look(make_shared<SimplePrinter>(name));
        else if (what == "copy") m = look(make_shared<CopyMachine>(name));
        else if (what == "office") m = look(make_shared<OfficeMachine>(name));
        else if (what == "can") {
            string roles;
            if (m.p) roles += " print";
            if (m.s) roles += " scan";
            if (m.f) roles += " fax";
            cout << (roles.empty() ? "-" : roles.substr(1)) << "\n";
        } else {
            cin >> page;
            if (what == "fax") cin >> number;
            if (what == "print") cout << (m.p ? m.p->printPage(page) : "cannot") << "\n";
            else if (what == "scan") cout << (m.s ? m.s->scanPage(page) : "cannot") << "\n";
            else cout << (m.f ? m.f->faxPage(page, number) : "cannot") << "\n";
        }
    }
}
