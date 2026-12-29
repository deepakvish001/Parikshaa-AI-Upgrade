#include <bits/stdc++.h>
using namespace std;

struct Snapshot {
    virtual ~Snapshot() = default;
    virtual string title() const = 0;
};

class Pad {
public:
    void draw(const string& shape, const string& color) {} // TODO
    bool recolor(int place, const string& color) { return false; }
    vector<string> picture() const { return {}; }
    shared_ptr<Snapshot> save(const string& title) const { return nullptr; }
    bool restore(const shared_ptr<Snapshot>& snapshot) { return false; }
};

// ---- The program around your classes. ----
struct Blank : Snapshot {
    string title() const override { return "blank"; }
};

string give(Pad& pad, const shared_ptr<Snapshot>& s) {
    return s ? s->title() + (pad.restore(s) ? " yes" : " no") : "none";
}

int main() {
    int q, p;
    cin >> q;
    Pad pads[2];
    Pad* pad = &pads[0];
    map<string, shared_ptr<Snapshot>> kept;
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "pad") { cin >> p; pad = &pads[p - 1]; }
        else if (name == "draw") { cin >> a >> b; pad->draw(a, b); }
        else if (name == "recolor") { cin >> p >> a; cout << (pad->recolor(p, a) ? "yes\n" : "no\n"); }
        else if (name == "show") {
            string text;
            for (const auto& s : pad->picture()) text += (text.empty() ? "" : " ") + s;
            cout << (text.empty() ? "-" : text) << "\n";
        }
        else if (name == "save") { cin >> a; kept[a] = pad->save(a); }
        else if (name == "restore") { cin >> a; cout << give(*pad, kept[a]) << "\n"; }
        else cout << give(*pad, make_shared<Blank>()) << "\n";
    }
}
