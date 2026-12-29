#include <bits/stdc++.h>
using namespace std;

struct Sender {
    virtual ~Sender() = default;
    virtual bool send(int id, const string& text) = 0;
};

struct Listener {
    virtual ~Listener() = default;
    virtual void on(const string& text) = 0;
};

class Store {
public:
    explicit Store(Sender& sender) {} // TODO
    bool begin() { return false; }
    bool set(const string& key, int value) { return false; }
    bool note(const string& text) { return false; }
    bool save() { return false; }
    bool cancel() { return false; }
    int get(const string& key) const { return 0; }
    int deliver() { return 0; }
    vector<int> waiting() const { return {}; }
};

class Inbox {
public:
    explicit Inbox(Listener& listener) {}
    bool receive(int id, const string& text) { return false; }
};

// ---- The program around your classes. ----
struct Printer : Listener {
    void on(const string& text) override { cout << "got " << text << "\n"; }
};

struct Line : Sender {
    Inbox& inbox;
    string kind = "up";
    int left = 0;
    explicit Line(Inbox& inbox) : inbox(inbox) {}
    bool send(int id, const string& text) override {
        cout << "try " << id << " " << text << "\n";
        bool good = kind == "up" || left > 0;
        left--;
        if (good || kind == "lost") inbox.receive(id, text);
        return good;
    }
};

int main() {
    int q, s = 0;
    cin >> q;
    Printer printer;
    Inbox inboxes[] = {Inbox(printer), Inbox(printer)};
    Line lines[] = {Line(inboxes[0]), Line(inboxes[1])};
    Store stores[] = {Store(lines[0]), Store(lines[1])};
    auto told = [](bool done) { cout << (done ? "ok" : "no") << "\n"; };
    while (q--) {
        string cmd, a;
        int n;
        cin >> cmd;
        Store& store = stores[s];
        if (cmd == "use") { cin >> s; s--; }
        else if (cmd == "line") cin >> lines[s].kind >> lines[s].left;
        else if (cmd == "begin") told(store.begin());
        else if (cmd == "save") told(store.save());
        else if (cmd == "cancel") told(store.cancel());
        else if (cmd == "set") { cin >> a >> n; told(store.set(a, n)); }
        else if (cmd == "note") { cin >> a; told(store.note(a)); }
        else if (cmd == "get") { cin >> a; cout << store.get(a) << "\n"; }
        else if (cmd == "deliver") { n = store.deliver(); cout << n << "\n"; }
        else if (cmd == "direct") {
            cin >> n >> a;
            bool fresh = inboxes[s].receive(n, a);
            cout << (fresh ? "new" : "seen") << "\n";
        } else {
            auto ids = store.waiting();
            if (ids.empty()) cout << "-";
            for (size_t i = 0; i < ids.size(); i++) cout << (i ? " " : "") << ids[i];
            cout << "\n";
        }
    }
}
