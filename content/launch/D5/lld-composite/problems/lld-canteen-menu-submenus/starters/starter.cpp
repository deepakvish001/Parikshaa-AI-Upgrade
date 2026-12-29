#include <bits/stdc++.h>
using namespace std;

struct Entry {
    virtual ~Entry() = default;
    virtual string name() const = 0;
    virtual vector<string> lines(int depth) const = 0;
    virtual Entry* find(const vector<string>& path) = 0;  // the entry stays yours: a plain pointer to it
};

class Dish : public Entry {
public:
    Dish(string name, int price) {} // TODO
    string name() const override { return ""; }
    vector<string> lines(int depth) const override { return {}; }
    Entry* find(const vector<string>& path) override { return nullptr; }
};

class Menu : public Entry {
public:
    explicit Menu(string name) {}
    bool add(shared_ptr<Entry> entry) { return false; }
    string name() const override { return ""; }
    vector<string> lines(int depth) const override { return {}; }
    Entry* find(const vector<string>& path) override { return nullptr; }
};

// ---- The program around your classes. ----
class Combo : public Entry {
    string label;
    int price;
    Dish gift;
    string giftName;

public:
    Combo(string name, int price, string free) : label(name), price(price), gift(free, 0), giftName(free) {}
    string name() const override { return label; }
    vector<string> lines(int depth) const override {
        string dots(depth, '.');
        return {dots + label + " " + to_string(price), dots + "with " + giftName};
    }

    Entry* find(const vector<string>& path) override {
        if (path.empty()) return this;
        return path.size() == 1 && path[0] == giftName ? &gift : nullptr;
    }
};

int main() {
    int q;
    cin >> q;
    Menu root("canteen");
    while (q--) {
        string name, where, word, free;
        int price;
        cin >> name >> where;
        vector<string> path;
        stringstream words(where);
        if (where != "-") while (getline(words, word, '/')) path.push_back(word);
        Entry* spot = root.find(path);
        if (name == "show") {
            if (!spot) { cout << "nowhere\n"; continue; }
            cout << "at " << where << "\n";
            for (const string& line : spot->lines(0)) cout << line << "\n";
            continue;
        }
        shared_ptr<Entry> entry;
        cin >> word;
        if (name == "menu") entry = make_shared<Menu>(word);
        else if (name == "dish") { cin >> price; entry = make_shared<Dish>(word, price); }
        else { cin >> price >> free; entry = make_shared<Combo>(word, price, free); }
        Menu* menu = dynamic_cast<Menu*>(spot);
        cout << (!menu ? "nowhere" : menu->add(entry) ? "added" : "taken") << "\n";
    }
}
