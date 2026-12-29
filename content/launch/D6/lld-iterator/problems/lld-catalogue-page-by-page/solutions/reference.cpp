#include <bits/stdc++.h>
using namespace std;

struct Page {
    vector<string> items;
    int version;
    bool last;
};

struct Source {
    virtual ~Source() = default;
    virtual Page fetch(int number) = 0;
};

class CatalogueWalk {
    shared_ptr<Source> source;
    int left;
    string given;  // the last item given; every name is after ""
    vector<string> items;
    size_t place = 0;
    int number = 0, version = 0;
    bool last = false, changed = false;

    void readPage() {
        Page page = source->fetch(++number);
        if (number == 1) version = page.version;
        if (page.version != version) {
            changed = true;
            return;
        }
        items.clear();
        for (const string& item : page.items)
            if (item > given) items.push_back(item);
        place = 0;
        last = page.last;
    }
    bool find() {
        while (place == items.size() && !last && !changed) readPage();
        return place < items.size();
    }

public:
    CatalogueWalk(shared_ptr<Source> source, int limit) : source(move(source)), left(limit) {}
    string peek() {
        if (left == 0) return "end";
        if (find()) return items[place];
        return changed ? "changed" : "end";
    }
    string next() {
        if (left == 0 || !find()) return peek();
        left--;
        given = items[place++];
        return given;
    }
    bool resume() {
        if (!changed) return false;
        items.clear();
        place = 0;
        number = 0;
        last = changed = false;
        return true;
    }
};

class Catalogue {
    shared_ptr<Source> source;

public:
    explicit Catalogue(shared_ptr<Source> source) : source(move(source)) {}
    shared_ptr<CatalogueWalk> walk(int limit) { return make_shared<CatalogueWalk>(source, limit); }
};

// ---- The program around your classes. ----
struct ShopSource : Source {
    int size, version = 1;
    set<string> names;
    string asked;
    explicit ShopSource(int size) : size(size) {}
    void put(const string& item) { version += names.insert(item).second; }
    void drop(const string& item) { version += names.erase(item); }
    Page fetch(int number) override {
        asked += " " + to_string(number);
        int all = names.size(), end = number * size, from = min(end - size, all);
        auto first = std::next(names.begin(), from), stop = std::next(first, min(end, all) - from);
        return {vector<string>(first, stop), version, end >= all};
    }
};

int main() {
    int q, k;
    cin >> q;
    shared_ptr<ShopSource> source;
    unique_ptr<Catalogue> catalogue;
    map<string, shared_ptr<CatalogueWalk>> walks;
    while (q--) {
        string name, a;
        cin >> name;
        if (name == "asked") {
            cout << (source->asked.empty() ? "-" : source->asked.substr(1)) << "\n";
            source->asked.clear();
            continue;
        }
        cin >> a;
        if (name == "open") {
            source = make_shared<ShopSource>(stoi(a));
            catalogue = make_unique<Catalogue>(source);
            walks.clear();
        } else if (name == "put") source->put(a);
        else if (name == "drop") source->drop(a);
        else if (name == "walk") { cin >> k; walks[a] = catalogue->walk(k); }
        else if (name == "peek") cout << walks[a]->peek() << "\n";
        else if (name == "resume") cout << (walks[a]->resume() ? "yes" : "no") << "\n";
        else {
            cin >> k;
            for (int i = 0; i < k; i++) cout << (i ? " " : "") << walks[a]->next();
            cout << "\n";
        }
    }
}
