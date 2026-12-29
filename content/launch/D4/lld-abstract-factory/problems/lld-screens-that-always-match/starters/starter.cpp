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

class LightTheme : public Theme {
public:
    // TODO: also write the classes that the themes make
    shared_ptr<Button> makeButton(const string& label) override { return nullptr; }
    shared_ptr<Menu> makeMenu() override { return nullptr; }
};

class DarkTheme : public Theme {
public:
    shared_ptr<Button> makeButton(const string& label) override { return nullptr; }
    shared_ptr<Menu> makeMenu() override { return nullptr; }
};

class Screen {
public:
    explicit Screen(shared_ptr<Theme> theme) {}
    void addButton(const string& label) {}
    void addMenu() {}
    bool addItem(const string& item) { return false; }
    bool press(const string& label) { return false; }
    vector<string> show() const { return {}; }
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
