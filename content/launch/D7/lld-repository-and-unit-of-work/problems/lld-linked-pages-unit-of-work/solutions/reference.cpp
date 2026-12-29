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
    using Pages = vector<shared_ptr<Page>>;
    Database& database;
    Pages fresh, changed, removed;

    static Pages::iterator place(Pages& pages, const string& id) {
        return find_if(pages.begin(), pages.end(), [&](const auto& p) { return p->id == id; });
    }
    static bool has(Pages& pages, const string& id) { return place(pages, id) != pages.end(); }
    static bool drop(Pages& pages, const string& id) {
        auto it = place(pages, id);
        if (it == pages.end()) return false;
        pages.erase(it);
        return true;
    }
    void insertPage(const Page& page, set<string>& done) {
        if (!done.insert(page.id).second) return;
        auto parent = place(fresh, page.parent);
        if (parent != fresh.end()) insertPage(**parent, done);
        database.insert(page);
    }
    void removePage(const Page& page, set<string>& done) {
        if (!done.insert(page.id).second) return;
        for (const auto& other : removed)
            if (other->parent == page.id) removePage(*other, done);
        database.remove(page);
    }

public:
    explicit UnitOfWork(Database& database) : database(database) {}
    bool registerNew(shared_ptr<Page> page) {
        if (has(fresh, page->id) || has(changed, page->id) || has(removed, page->id)) return false;
        fresh.push_back(move(page));
        return true;
    }
    bool registerChanged(shared_ptr<Page> page) {
        if (has(removed, page->id)) return false;
        if (!has(fresh, page->id) && !has(changed, page->id)) changed.push_back(move(page));
        return true;
    }
    bool registerRemoved(shared_ptr<Page> page) {
        if (has(removed, page->id)) return false;
        if (!drop(fresh, page->id)) {
            drop(changed, page->id);
            removed.push_back(move(page));
        }
        return true;
    }
    void rollback() {
        fresh.clear();
        changed.clear();
        removed.clear();
    }
    int commit() {
        int writes = fresh.size() + changed.size() + removed.size();
        set<string> done;
        for (const auto& page : fresh) insertPage(*page, done);
        for (const auto& page : changed) database.update(*page);
        for (const auto& page : removed) removePage(*page, done);
        rollback();
        return writes;
    }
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
