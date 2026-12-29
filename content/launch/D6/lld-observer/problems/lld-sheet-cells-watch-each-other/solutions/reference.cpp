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
struct Cell {
    string name;
    int value = 0;
    shared_ptr<Formula> formula;
    vector<Cell*> inputs, users;
    vector<CellWatcher*> watchers;

    void follow(shared_ptr<Formula> newFormula, vector<Cell*> newInputs) {
        for (Cell* c : inputs) c->users.erase(find(c->users.begin(), c->users.end(), this));
        formula = move(newFormula);
        inputs = move(newInputs);
        for (Cell* c : inputs) c->users.push_back(this);
    }
    int compute() const {
        vector<int> values;
        for (const Cell* c : inputs) values.push_back(c->value);
        return formula->compute(values);
    }
};

class Sheet {
    map<string, Cell> cells;  // a map never moves its cells, so pointers to them stay good

    Cell& cellOf(const string& name) {
        Cell& cell = cells[name];
        cell.name = name;
        return cell;
    }
    static void visit(Cell* cell, set<Cell*>& seen, vector<Cell*>& order) {
        if (!seen.insert(cell).second) return;
        for (Cell* user : cell->users) visit(user, seen, order);
        order.push_back(cell);
    }
    // The start and every cell that depends on it, inputs before users.
    static vector<Cell*> reachedFrom(Cell& start) {
        set<Cell*> seen;
        vector<Cell*> order;
        visit(&start, seen, order);
        reverse(order.begin(), order.end());
        return order;
    }
    static void settle(Cell& start, int startValue, const vector<Cell*>& reached) {
        map<string, Cell*> changed;
        for (Cell* cell : reached) {
            bool moved = any_of(cell->inputs.begin(), cell->inputs.end(), [&](Cell* c) { return changed.count(c->name) > 0; });
            if (cell != &start && !moved) continue;
            int now = cell == &start ? startValue : cell->compute();
            if (now == cell->value) continue;
            cell->value = now;
            changed[cell->name] = cell;
        }
        for (const auto& [name, cell] : changed)
            for (CellWatcher* w : cell->watchers) w->changed(name, cell->value);
    }

public:
    int value(const string& cell) { return cellOf(cell).value; }
    void watch(const string& cell, CellWatcher* watcher) { cellOf(cell).watchers.push_back(watcher); }
    void setNumber(const string& cell, int number) {
        Cell& start = cellOf(cell);
        start.follow(nullptr, {});
        settle(start, number, reachedFrom(start));
    }
    bool setFormula(const string& cell, shared_ptr<Formula> formula) {
        Cell& start = cellOf(cell);
        vector<Cell*> inputs;
        for (const auto& name : formula->inputs()) inputs.push_back(&cellOf(name));
        auto reached = reachedFrom(start);
        for (Cell* input : inputs)
            if (find(reached.begin(), reached.end(), input) != reached.end()) return false;
        start.follow(move(formula), move(inputs));
        settle(start, start.compute(), reached);
        return true;
    }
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
