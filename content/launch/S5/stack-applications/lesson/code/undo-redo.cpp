#include <bits/stdc++.h>
using namespace std;

// A tiny editor. Every change is saved as an action on the undo stack.
// Undo moves the newest action to the redo stack; redo moves it back.
// A new change clears the redo stack: that future no longer exists.
struct Action {
    bool isType;  // true: text was typed; false: text was deleted
    string text;  // what was typed, or what was deleted
};

struct Editor {
    string doc;
    vector<Action> undoSt, redoSt;

    void apply(const Action& a) {
        if (a.isType) doc += a.text;
        else doc.erase(doc.size() - a.text.size());
    }
    void unapply(const Action& a) {
        if (a.isType) doc.erase(doc.size() - a.text.size());
        else doc += a.text;
    }
    void type(const string& t) {
        Action a{true, t};
        apply(a);
        undoSt.push_back(a);
        redoSt.clear();
    }
    void del(int k) {
        k = min(k, (int)doc.size());
        Action a{false, doc.substr(doc.size() - k)};  // save what we remove, so undo can put it back
        apply(a);
        undoSt.push_back(a);
        redoSt.clear();
    }
    bool undo() {
        if (undoSt.empty()) return false;
        Action a = undoSt.back(); undoSt.pop_back();
        unapply(a);
        redoSt.push_back(a);
        return true;
    }
    bool redo() {
        if (redoSt.empty()) return false;
        Action a = redoSt.back(); redoSt.pop_back();
        apply(a);
        undoSt.push_back(a);
        return true;
    }
};

int main() {
    Editor e;
    auto show = [&](const string& what, bool ok) {
        cout << left << setw(12) << what << (ok ? "" : "(nothing) ") << "doc=\"" << e.doc
             << "\" undo=" << e.undoSt.size() << " redo=" << e.redoSt.size() << "\n";
    };
    e.type("cat"); show("type cat", true);
    e.type("fish"); show("type fish", true);
    e.del(2); show("delete 2", true);
    show("undo", e.undo());
    show("undo", e.undo());
    show("redo", e.redo());
    e.type("dog"); show("type dog", true);
    show("redo", e.redo());
    show("undo", e.undo());
    show("undo", e.undo());
    show("undo", e.undo());
}
