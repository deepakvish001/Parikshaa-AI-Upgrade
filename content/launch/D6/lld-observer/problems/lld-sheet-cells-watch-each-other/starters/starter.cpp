#include <bits/stdc++.h>
using namespace std;

struct Formula {
    virtual ~Formula() = default;
    virtual vector<string> inputs() const = 0;
    virtual int compute(const vector<int>& values) = 0;
};

struct CellWatcher {
    virtual ~CellWatcher() = default;
    virtual void changed(const string& cell, int value) = 0;
};

// The program keeps every watcher alive, so plain pointers are safe for them.
class Sheet {
public:
    int value(const string& cell) { return 0; } // TODO
    void setNumber(const string& cell, int number) {}
    bool setFormula(const string& cell, shared_ptr<Formula> formula) { return false; }
    void watch(const string& cell, CellWatcher* watcher) {}
};

// ---- The program around your classes. ----
class Recipe : public Formula {
    string cell, kind;
    vector<string> names;
    vector<string>& made;

public:
    Recipe(string cell, string kind, vector<string> names, vector<string>& made)
        : cell(move(cell)), kind(move(kind)), names(move(names)), made(made) {}
    vector<string> inputs() const override { return names; }
    int compute(const vector<int>& values) override {
        made.push_back(cell);
        if (kind == "max") return *max_element(values.begin(), values.end());
        if (kind == "min") return *min_element(values.begin(), values.end());
        return accumulate(values.begin(), values.end(), 0);
    }
};

class Eye : public CellWatcher {
    Sheet& sheet;
    string other;
    vector<string>& notes;

public:
    Eye(Sheet& sheet, string other, vector<string>& notes) : sheet(sheet), other(move(other)), notes(notes) {}
    void changed(const string& cell, int value) override {
        notes.push_back(cell + "=" + to_string(value) + "/" + other + "=" + to_string(sheet.value(other)));
    }
};

string joined(const vector<string>& words) {
    string text;
    for (const auto& w : words) text += (text.empty() ? "" : " ") + w;
    return text.empty() ? "-" : text;
}

int main() {
    int q;
    cin >> q;
    Sheet sheet;
    vector<unique_ptr<Eye>> eyes;
    vector<string> made, notes;
    while (q--) {
        string command, cell, word;
        cin >> command >> cell;
        if (command == "value") cout << sheet.value(cell) << "\n";
        else if (command == "watch") {
            cin >> word;
            eyes.push_back(make_unique<Eye>(sheet, word, notes));
            sheet.watch(cell, eyes.back().get());
        } else {
            made.clear();
            notes.clear();
            int number;
            if (command == "set") { cin >> number; sheet.setNumber(cell, number); }
            else {
                cin >> word >> number;
                vector<string> names(number);
                for (auto& name : names) cin >> name;
                if (!sheet.setFormula(cell, make_shared<Recipe>(cell, word, names, made))) cout << "loop ";
            }
            sort(made.begin(), made.end());
            cout << joined(made) << " | " << joined(notes) << "\n";
        }
    }
}
