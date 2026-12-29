#include <bits/stdc++.h>
using namespace std;

struct Ink {
    virtual ~Ink() = default;
    virtual int flow(int wanted) = 0;
    virtual string colour() const = 0;
};

class BottleInk : public Ink {
public:
    BottleInk(string colour, int amount) {} // TODO
    int flow(int wanted) override { return 0; }
    string colour() const override { return ""; }
};

class GelInk : public Ink {
public:
    GelInk(string colour, int amount) {}
    int flow(int wanted) override { return 0; }
    string colour() const override { return ""; }
};

class Pen {
public:
    explicit Pen(shared_ptr<Ink> ink) {}
    int write(const string& word) { return 0; }
    shared_ptr<Ink> change(shared_ptr<Ink> ink) { return ink; }
    vector<string> page() const { return {}; }
    int used() const { return 0; }
};

// ---- The program around your classes. ----
class MagicInk : public Ink {
    int flows = 0;

public:
    int flow(int wanted) override {
        flows++;
        return wanted;
    }

    string colour() const override { return "magic" + to_string(flows); }
};

int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Ink>> inks;
    map<string, shared_ptr<Pen>> pens;
    while (q--) {
        string name, key, a;
        int n;
        cin >> name >> key;
        if (name == "bottle") { cin >> a >> n; inks[key] = make_shared<BottleInk>(a, n); }
        else if (name == "gel") { cin >> a >> n; inks[key] = make_shared<GelInk>(a, n); }
        else if (name == "magic") inks[key] = make_shared<MagicInk>();
        else if (name == "pen") { cin >> a; pens[key] = make_shared<Pen>(inks[a]); }
        else if (name == "write") { cin >> a; cout << pens[key]->write(a) << "\n"; }
        else if (name == "change") {
            cin >> a;
            shared_ptr<Ink> old = pens[key]->change(inks[a]);
            string found = "lost";
            for (const auto& e : inks) if (e.second == old) found = e.first;
            cout << found << "\n";
        }
        else if (name == "page") {
            auto&& page = pens[key]->page();
            if (page.empty()) cout << "-";
            for (size_t i = 0; i < page.size(); i++) cout << (i ? " " : "") << page[i];
            cout << "\n";
        }
        else cout << pens[key]->used() << "\n";
    }
}
