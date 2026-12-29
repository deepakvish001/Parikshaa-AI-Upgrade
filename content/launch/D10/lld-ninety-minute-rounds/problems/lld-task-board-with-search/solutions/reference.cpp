#include <bits/stdc++.h>
using namespace std;

class Task;

struct Filter {
    virtual ~Filter() = default;
    virtual bool matches(const Task& task) const = 0;
};

class Task {
    string id_, title_;
    vector<string> past;

public:
    Task(string id, string title) : id_(std::move(id)), title_(std::move(title)) {}
    string id() const { return id_; }
    string title() const { return title_; }
    string column() const { return past.back(); }
    void enter(const string& column) { past.push_back(column); }
    vector<string> history() const { return past; }
};

class HasWord : public Filter {
    string word;

public:
    explicit HasWord(string word) : word(std::move(word)) {}
    bool matches(const Task& task) const override {
        return (" " + task.title() + " ").find(" " + word + " ") != string::npos;
    }
};

class InColumn : public Filter {
    string column;

public:
    explicit InColumn(string column) : column(std::move(column)) {}
    bool matches(const Task& task) const override { return task.column() == column; }
};

class Both : public Filter {
    shared_ptr<Filter> first, second;

public:
    Both(shared_ptr<Filter> first, shared_ptr<Filter> second) : first(std::move(first)), second(std::move(second)) {}
    bool matches(const Task& task) const override { return first->matches(task) && second->matches(task); }
};

struct Column {
    int limit = 0;
    vector<string> ids;
    bool isFull() const { return (int)ids.size() >= limit; }
};

class TaskBoard {
    map<string, Column> columns;
    vector<Task> all;  // in the order of adding
    unordered_map<string, size_t> place;

    bool hasRoom(const string& column) const {
        auto it = columns.find(column);
        return it != columns.end() && !it->second.isFull();
    }

    void put(Task& task, const string& column) {
        columns[column].ids.push_back(task.id());
        task.enter(column);
    }

public:
    bool addColumn(const string& name, int limit) { return columns.emplace(name, Column{limit, {}}).second; }

    bool setLimit(const string& name, int limit) {
        auto it = columns.find(name);
        if (it == columns.end()) return false;
        it->second.limit = limit;
        return true;
    }

    bool add(const string& id, const string& column, const string& title) {
        if (place.count(id) || !hasRoom(column)) return false;
        place[id] = all.size();
        all.emplace_back(id, title);
        put(all.back(), column);
        return true;
    }

    bool move(const string& id, const string& column) {
        auto it = place.find(id);
        if (it == place.end() || all[it->second].column() == column || !hasRoom(column)) return false;
        Task& task = all[it->second];
        vector<string>& old = columns[task.column()].ids;
        old.erase(find(old.begin(), old.end(), id));
        put(task, column);
        return true;
    }

    vector<string> tasks(const string& column) const {
        auto it = columns.find(column);
        return it == columns.end() ? vector<string>() : it->second.ids;
    }

    vector<string> history(const string& id) const {
        auto it = place.find(id);
        return it == place.end() ? vector<string>() : all[it->second].history();
    }

    vector<string> search(const Filter& filter) const {
        vector<string> found;
        for (const Task& task : all)
            if (filter.matches(task)) found.push_back(task.id());
        return found;
    }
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
