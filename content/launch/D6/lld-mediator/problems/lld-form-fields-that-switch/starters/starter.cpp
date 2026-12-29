#include <bits/stdc++.h>
using namespace std;

struct Mediator {
    virtual ~Mediator() = default;
    virtual void changed(const string& name) = 0;
};

struct Rule {
    virtual ~Rule() = default;
    virtual bool allows(const string& value) const = 0;
};

class Field {
public:
    Field(const string& name, Mediator& mediator) {} // TODO
    string name() const { return ""; }
    string value() const { return ""; }
    bool enabled() const { return false; }
    bool setValue(const string& value) { return false; }
    void setEnabled(bool on) {}
};

class Form : public Mediator {
public:
    bool addField(const string& name) { return false; }
    shared_ptr<Field> field(const string& name) { return make_shared<Field>(name, *this); }
    bool addRule(const string& target, const string& source, shared_ptr<Rule> rule) { return false; }
    void changed(const string& name) override {}
};

// ---- The program around your classes. ----
struct Is : Rule {
    string word;
    explicit Is(const string& word) : word(word) {}
    bool allows(const string& value) const override { return value == word; }
};

struct IsNot : Rule {
    string word;
    explicit IsNot(const string& word) : word(word) {}
    bool allows(const string& value) const override { return value != word; }
};

string dash(const string& s) { return s.empty() ? "-" : s; }
string state(const Field& f) { return dash(f.value()) + (f.enabled() ? " on" : " off"); }

struct Notebook : Mediator {
    Field* probe = nullptr;
    void changed(const string&) override { cout << "told " << state(*probe) << "\n"; }
};

int main() {
    Form forms[2];
    vector<string> names[2];
    Notebook book;
    Field probe("probe", book);
    book.probe = &probe;
    int q, k = 0;
    cin >> q;
    while (q--) {
        string c, a, b, w;
        cin >> c;
        Form& form = forms[k];
        bool ok;
        if (c == "form") { cin >> k; k--; continue; }
        if (c == "show") {
            string row;
            for (const auto& n : names[k]) {
                auto f = form.field(n);
                row += (row.empty() ? "" : " ") + n + "=" + (f->enabled() ? dash(f->value()) : "off");
            }
            cout << dash(row) << "\n";
            continue;
        }
        if (c == "probe_on" || c == "probe_off") {
            probe.setEnabled(c == "probe_on");
            cout << state(probe) << "\n";
            continue;
        }
        if (c == "field") {
            cin >> a;
            ok = form.addField(a);
            if (find(names[k].begin(), names[k].end(), a) == names[k].end()) names[k].push_back(a);
        } else if (c == "set") { cin >> a >> w; ok = form.field(a)->setValue(w); }
        else if (c == "clear") { cin >> a; ok = form.field(a)->setValue(""); }
        else if (c == "probe_set") { cin >> w; ok = probe.setValue(w); }
        else if (c == "probe_clear") ok = probe.setValue("");
        else {
            cin >> a >> b;
            if (c != "filled") cin >> w;
            if (c == "is") ok = form.addRule(a, b, make_shared<Is>(w));
            else ok = form.addRule(a, b, make_shared<IsNot>(w));
        }
        cout << (ok ? "yes" : "no") << "\n";
    }
}
