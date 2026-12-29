#include <bits/stdc++.h>
using namespace std;

struct Button {
    virtual ~Button() = default;
    virtual void press() = 0;
    virtual string draw() const = 0;
};

struct Menu {
    virtual ~Menu() = default;
    virtual void add(const string& item) = 0;
    virtual string draw() const = 0;
};

struct Theme {
    virtual ~Theme() = default;
    virtual shared_ptr<Button> makeButton(const string& label) = 0;
    virtual shared_ptr<Menu> makeMenu() = 0;
};

class LightButton : public Button {
    string label;
    bool on = false;

public:
    explicit LightButton(string label) : label(move(label)) {}
    void press() override { on = !on; }
    string draw() const override { return "[" + label + (on ? "*]" : "]"); }
};

class LightMenu : public Menu {
    string items;

public:
    void add(const string& item) override { items += (items.empty() ? "" : "|") + item; }
    string draw() const override { return "[" + items + "]"; }
};

class DarkButton : public Button {
    string label;
    bool on = false;

public:
    explicit DarkButton(string label) : label(move(label)) {}
    void press() override { on = !on; }
    string draw() const override { return on ? "##" + label + "##" : "#" + label + "#"; }
};

class DarkMenu : public Menu {
    string text = "#";

public:
    void add(const string& item) override { text += item + "#"; }
    string draw() const override { return text; }
};

class LightTheme : public Theme {
public:
    shared_ptr<Button> makeButton(const string& label) override { return make_shared<LightButton>(label); }
    shared_ptr<Menu> makeMenu() override { return make_shared<LightMenu>(); }
};

class DarkTheme : public Theme {
public:
    shared_ptr<Button> makeButton(const string& label) override { return make_shared<DarkButton>(label); }
    shared_ptr<Menu> makeMenu() override { return make_shared<DarkMenu>(); }
};

class Screen {
    shared_ptr<Theme> theme;
    vector<function<string()>> drawings;
    map<string, shared_ptr<Button>> first;
    shared_ptr<Menu> menu;

public:
    explicit Screen(shared_ptr<Theme> theme) : theme(move(theme)) {}
    void addButton(const string& label) {
        auto button = theme->makeButton(label);
        drawings.push_back([button] { return button->draw(); });
        first.emplace(label, button);
    }
    void addMenu() {
        menu = theme->makeMenu();
        drawings.push_back([made = menu] { return made->draw(); });
    }
    bool addItem(const string& item) {
        if (!menu) return false;
        menu->add(item);
        return true;
    }
    bool press(const string& label) {
        auto it = first.find(label);
        if (it == first.end()) return false;
        it->second->press();
        return true;
    }
    vector<string> show() const {
        vector<string> texts;
        for (const auto& drawing : drawings) texts.push_back(drawing());
        return texts;
    }
};

// ---- The program around your classes. ----
struct PaperButton : Button {
    string label;
    int times = 0;
    explicit PaperButton(string label) : label(move(label)) {}
    void press() override { times++; }
    string draw() const override { return "(" + label + (times % 2 ? "!)" : ")"); }
};

struct PaperMenu : Menu {
    string items;
    void add(const string& item) override { items += (items.empty() ? "" : ",") + item; }
    string draw() const override { return "(" + items + ")"; }
};

struct PaperTheme : Theme {
    int buttons = 0, menus = 0;
    shared_ptr<Button> makeButton(const string& label) override { buttons++; return make_shared<PaperButton>(label); }
    shared_ptr<Menu> makeMenu() override { menus++; return make_shared<PaperMenu>(); }
};

int main() {
    int q;
    cin >> q;
    auto paper = make_shared<PaperTheme>();
    map<string, shared_ptr<Theme>> themes{{"light", make_shared<LightTheme>()}, {"dark", make_shared<DarkTheme>()}, {"paper", paper}};
    vector<shared_ptr<Screen>> screens;
    shared_ptr<Screen> screen;
    while (q--) {
        string name, word;
        cin >> name;
        if (name != "menu" && name != "show" && name != "made") cin >> word;
        if (name == "open") screens.push_back(screen = make_shared<Screen>(themes[word]));
        else if (name == "use") screen = screens[stoi(word) - 1];
        else if (name == "button") screen->addButton(word);
        else if (name == "menu") screen->addMenu();
        else if (name == "item") cout << (screen->addItem(word) ? "yes\n" : "no\n");
        else if (name == "press") cout << (screen->press(word) ? "yes\n" : "no\n");
        else if (name == "show") {
            vector<string> texts = screen->show();
            if (texts.empty()) cout << "-";
            for (size_t i = 0; i < texts.size(); i++) cout << (i ? " " : "") << texts[i];
            cout << "\n";
        } else cout << paper->buttons << " " << paper->menus << "\n";
    }
}
