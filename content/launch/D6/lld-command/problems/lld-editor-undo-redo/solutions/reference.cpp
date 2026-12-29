#include <bits/stdc++.h>
using namespace std;

class Page {
    string content;

public:
    string text() const { return content; }
    int insert(int at, const string& more) {
        int place = min(at, (int)content.size());
        content.insert(place, more);
        return place;
    }
    string remove(int at, int count) {
        int from = min(at, (int)content.size());
        string gone = content.substr(from, count);
        content.erase(from, count);
        return gone;
    }
};

struct Command {
    virtual ~Command() = default;
    virtual void run(Page& page) = 0;
    virtual void undo(Page& page) = 0;
};

class Insert : public Command {
    int at, place = 0;
    string text;

public:
    Insert(int at, string text) : at(at), text(move(text)) {}
    void run(Page& page) override { place = page.insert(at, text); }
    void undo(Page& page) override { page.remove(place, text.size()); }
};

class Erase : public Command {
    int at, amount;
    string gone;

public:
    Erase(int at, int count) : at(at), amount(count) {}
    void run(Page& page) override { gone = page.remove(at, amount); }
    void undo(Page& page) override { page.insert(at, gone); }
};

class Editor {
    Page& page;
    size_t limit;
    deque<shared_ptr<Command>> done, undone;

public:
    Editor(Page& page, int limit) : page(page), limit(limit) {}
    void run(shared_ptr<Command> command) {
        command->run(page);
        done.push_back(move(command));
        undone.clear();
        if (done.size() > limit) done.pop_front();
    }
    bool undo() {
        if (done.empty()) return false;
        auto command = done.back();
        done.pop_back();
        command->undo(page);
        undone.push_back(command);
        return true;
    }
    bool redo() {
        if (undone.empty()) return false;
        auto command = undone.back();
        undone.pop_back();
        command->run(page);
        done.push_back(command);
        return true;
    }
};

// ---- The program around your classes. ----
struct Paint : Command {
    string& paper;
    string colour, old;
    Paint(string& paper, string colour) : paper(paper), colour(move(colour)) {}
    void run(Page&) override {
        old = paper;
        paper = colour;
    }
    void undo(Page&) override { paper = old; }
};

int main() {
    int q;
    cin >> q;
    string paper = "white";
    auto page = make_unique<Page>();
    auto editor = make_unique<Editor>(*page, 100);
    while (q--) {
        string name, word;
        int a, b;
        cin >> name;
        if (name == "open") {
            cin >> a;
            paper = "white";
            auto fresh = make_unique<Page>();
            editor = make_unique<Editor>(*fresh, a);
            page = move(fresh);
        } else if (name == "insert") {
            cin >> a >> word;
            editor->run(make_shared<Insert>(a, word));
        } else if (name == "erase") {
            cin >> a >> b;
            editor->run(make_shared<Erase>(a, b));
        } else if (name == "paint") {
            cin >> word;
            editor->run(make_shared<Paint>(paper, word));
        } else if (name == "show") {
            cout << (page->text().empty() ? "-" : page->text()) << " " << paper << "\n";
        } else {
            cout << ((name == "undo" ? editor->undo() : editor->redo()) ? "yes" : "no") << "\n";
        }
    }
}
