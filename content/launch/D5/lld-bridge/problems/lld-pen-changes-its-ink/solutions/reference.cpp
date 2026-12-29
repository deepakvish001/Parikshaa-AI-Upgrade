#include <bits/stdc++.h>
using namespace std;

struct Ink {
    virtual ~Ink() = default;
    virtual int flow(int wanted) = 0;
    virtual string colour() const = 0;
};

class BottleInk : public Ink {
    string name;
    int left;

public:
    BottleInk(string colour, int amount) : name(move(colour)), left(amount) {}
    int flow(int wanted) override {
        int given = min(wanted, left);
        left -= given;
        return given;
    }
    string colour() const override { return name; }
};

class GelInk : public Ink {
    string name;
    int left;

public:
    GelInk(string colour, int amount) : name(move(colour)), left(amount) {}
    int flow(int wanted) override {
        if (left < wanted) return 0;
        left -= wanted;
        return wanted;
    }
    string colour() const override { return name; }
};

class Pen {
    shared_ptr<Ink> ink;
    vector<string> pieces;
    int letters = 0;

public:
    explicit Pen(shared_ptr<Ink> ink) : ink(move(ink)) {}
    int write(const string& word) {
        int given = ink->flow((int)word.size());
        if (given > 0) {
            pieces.push_back(ink->colour() + ":" + word.substr(0, given));
            letters += given;
        }
        return given;
    }
    shared_ptr<Ink> change(shared_ptr<Ink> other) {
        swap(ink, other);
        return other;
    }
    vector<string> page() const { return pieces; }
    int used() const { return letters; }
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
