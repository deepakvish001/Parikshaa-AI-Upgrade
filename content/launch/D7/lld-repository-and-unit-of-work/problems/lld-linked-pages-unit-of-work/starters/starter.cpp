#include <bits/stdc++.h>
using namespace std;

struct Page {
    string id, parent, title;
};

struct Database {
    virtual ~Database() = default;
    virtual void insert(const Page& page) = 0;
    virtual void update(const Page& page) = 0;
    virtual void remove(const Page& page) = 0;
};

class UnitOfWork {
public:
    explicit UnitOfWork(Database& database) {} // TODO
    bool registerNew(shared_ptr<Page> page) { return false; }
    bool registerChanged(shared_ptr<Page> page) { return false; }
    bool registerRemoved(shared_ptr<Page> page) { return false; }
    void rollback() {}
    int commit() { return 0; }
};

// ---- The program around your classes. ----
class WriteBook : public Database {
    void note(const string& text) {
        total++;
        fresh.push_back(text);
    }

public:
    int total = 0;
    vector<string> fresh;
    void insert(const Page& page) override { note("+" + page.id + ":" + page.title); }
    void update(const Page& page) override { note("~" + page.id + ":" + page.title); }
    void remove(const Page& page) override { note("-" + page.id); }
};

int main() {
    int q;
    cin >> q;
    WriteBook book;
    UnitOfWork one(book), two(book);
    UnitOfWork* unit = &one;
    map<string, shared_ptr<Page>> pages;
    while (q--) {
        string name, id;
        cin >> name;
        if (name == "rollback") {
            unit->rollback();
        } else if (name == "written") {
            cout << book.total << "\n";
        } else if (name == "commit") {
            cout << unit->commit();
            for (const auto& text : book.fresh) cout << " " << text;
            cout << "\n";
            book.fresh.clear();
        } else {
            cin >> id;
            if (name == "use") {
                unit = id == "1" ? &one : &two;
            } else if (name == "page") {
                auto page = make_shared<Page>();
                page->id = id;
                cin >> page->parent >> page->title;
                pages[id] = page;
            } else if (name == "title") {
                cin >> pages[id]->title;
            } else {
                bool ok = name == "new" ? unit->registerNew(pages[id])
                        : name == "change" ? unit->registerChanged(pages[id])
                                           : unit->registerRemoved(pages[id]);
                cout << (ok ? "yes" : "no") << "\n";
            }
        }
    }
}
