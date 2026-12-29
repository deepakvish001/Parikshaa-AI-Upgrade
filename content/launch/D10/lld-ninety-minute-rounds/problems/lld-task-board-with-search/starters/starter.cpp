#include <bits/stdc++.h>
using namespace std;

class Task;

struct Filter {
    virtual ~Filter() = default;
    virtual bool matches(const Task& task) const = 0;
};

class Task {
public:
    string id() const { return ""; }
    string title() const { return ""; }
    string column() const { return ""; }
};

class HasWord : public Filter {
public:
    explicit HasWord(const string& word) {} // TODO
    bool matches(const Task& task) const override { return false; }
};

class InColumn : public Filter {
public:
    explicit InColumn(const string& column) {}
    bool matches(const Task& task) const override { return false; }
};

class Both : public Filter {
public:
    Both(shared_ptr<Filter> first, shared_ptr<Filter> second) {}
    bool matches(const Task& task) const override { return false; }
};

class TaskBoard {
public:
    bool addColumn(const string& name, int limit) { return false; }
    bool setLimit(const string& name, int limit) { return false; }
    bool add(const string& id, const string& column, const string& title) { return false; }
    bool move(const string& id, const string& column) { return false; }
    vector<string> tasks(const string& column) const { return {}; }
    vector<string> history(const string& id) const { return {}; }
    vector<string> search(const Filter& filter) const { return {}; }
};

// ---- The program around your classes. ----
class Longer : public Filter {
    int words;

public:
    explicit Longer(int words) : words(words) {}
    bool matches(const Task& task) const override {
        string title = task.title();
        return count(title.begin(), title.end(), ' ') + 1 > words;
    }
};

void say(bool b) { cout << (b ? "yes" : "no") << "\n"; }

void say(const vector<string>& list) {
    if (list.empty()) cout << "-";
    for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i];
    cout << "\n";
}

int main() {
    int q, n;
    cin >> q;
    TaskBoard board;
    map<string, shared_ptr<Filter>> kept;
    while (q--) {
        string name, a, b, c;
        cin >> name >> a;
        if (name == "word") { cin >> b; kept[a] = make_shared<HasWord>(b); }
        else if (name == "in") { cin >> b; kept[a] = make_shared<InColumn>(b); }
        else if (name == "longer") { cin >> n; kept[a] = make_shared<Longer>(n); }
        else if (name == "both") { cin >> b >> c; kept[a] = make_shared<Both>(kept[b], kept[c]); }
        else if (name == "column") { cin >> n; say(board.addColumn(a, n)); }
        else if (name == "limit") { cin >> n; say(board.setLimit(a, n)); }
        else if (name == "add") {
            string title;
            cin >> b >> n;
            while (n--) { cin >> c; title += (title.empty() ? "" : " ") + c; }
            say(board.add(a, b, title));
        }
        else if (name == "move") { cin >> b; say(board.move(a, b)); }
        else if (name == "tasks") say(board.tasks(a));
        else if (name == "history") say(board.history(a));
        else say(board.search(*kept[a]));
    }
}
