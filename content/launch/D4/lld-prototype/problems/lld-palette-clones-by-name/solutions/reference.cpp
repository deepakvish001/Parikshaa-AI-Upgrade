#include <bits/stdc++.h>
using namespace std;

struct Widget {
    virtual ~Widget() = default;
    virtual shared_ptr<Widget> clone() const = 0;
    virtual void resize(int width) = 0;
    virtual string show() const = 0;
};

class Button : public Widget {
    string label;
    int width;

public:
    Button(const string& label, int width) : label(label), width(width) {}
    shared_ptr<Widget> clone() const override { return make_shared<Button>(*this); }
    void resize(int value) override { width = value; }
    string show() const override { return "button:" + label + ":" + to_string(width); }
};

class Slider : public Widget {
    int low, high, width;

public:
    Slider(int low, int high, int width) : low(low), high(high), width(max(20, width)) {}
    shared_ptr<Widget> clone() const override { return make_shared<Slider>(*this); }
    void resize(int value) override { width = max(20, value); }
    string show() const override {
        return "slider:" + to_string(low) + "-" + to_string(high) + ":" + to_string(width);
    }
};

class Palette {
    map<string, shared_ptr<Widget>> saved;

public:
    void save(const string& name, shared_ptr<Widget> widget) { saved[name] = widget->clone(); }
    shared_ptr<Widget> create(const string& name) const {
        auto found = saved.find(name);
        return found == saved.end() ? nullptr : found->second->clone();
    }
    bool remove(const string& name) { return saved.erase(name) > 0; }
    vector<string> names() const {
        vector<string> list;
        for (const auto& entry : saved) list.push_back(entry.first);
        return list;
    }
};

// ---- The program around your classes. ----
class Stamp : public Widget {
    string text;
    int width, times = 0;

public:
    Stamp(const string& text, int width) : text(text), width(width) {}
    shared_ptr<Widget> clone() const override { return make_shared<Stamp>(*this); }
    void resize(int value) override { width = value; times++; }
    string show() const override {
        return "stamp:" + text + ":" + to_string(width) + ":" + to_string(times);
    }
};

int main() {
    int q;
    cin >> q;
    Palette palettes[3];
    vector<shared_ptr<Widget>> screen;
    auto at = [&](int i) { return i <= (int)screen.size() ? screen[i - 1] : nullptr; };
    while (q--) {
        string command, name;
        int a, b, c;
        cin >> command;
        if (command == "button") { cin >> name >> a; screen.push_back(make_shared<Button>(name, a)); }
        else if (command == "slider") { cin >> a >> b >> c; screen.push_back(make_shared<Slider>(a, b, c)); }
        else if (command == "stamp") { cin >> name >> a; screen.push_back(make_shared<Stamp>(name, a)); }
        else if (command == "create") {
            cin >> a >> name;
            shared_ptr<Widget> widget = palettes[a].create(name);
            if (widget) screen.push_back(widget);
            cout << (widget ? widget->show() : "none") << "\n";
        }
        else if (command == "remove") { cin >> a >> name; cout << (palettes[a].remove(name) ? "yes" : "no") << "\n"; }
        else if (command == "names") {
            cin >> a;
            string line;
            for (const string& word : palettes[a].names()) line += (line.empty() ? "" : " ") + word;
            cout << (line.empty() ? "-" : line) << "\n";
        }
        else {
            if (command == "save") cin >> a >> name >> b;
            else cin >> b;
            if (command == "resize") cin >> c;
            shared_ptr<Widget> widget = at(b);
            if (!widget) cout << "none\n";
            else if (command == "save") palettes[a].save(name, widget);
            else if (command == "resize") widget->resize(c);
            else cout << widget->show() << "\n";
        }
    }
}
