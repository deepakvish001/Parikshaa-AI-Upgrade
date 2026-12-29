#include <bits/stdc++.h>
using namespace std;

struct Clock {
    virtual ~Clock() = default;
    virtual int now() const = 0;
};

int levelNamed(const string& right) { return right == "write" ? 2 : right == "read" ? 1 : 0; }

struct Item {
    string name;
    bool isFolder;
    Item* parent;
    string topOwner;
    map<string, int> shared;
    map<string, Item*> inside;

    Item(string name, bool isFolder, Item* parent, string topOwner)
        : name(name), isFolder(isFolder), parent(parent), topOwner(topOwner) {
        if (parent) parent->inside[name] = this;
    }
    bool isWithin(const Item* other) const {
        for (const Item* at = this; at; at = at->parent)
            if (at == other) return true;
        return false;
    }
    const string& owner() const { return parent ? parent->owner() : topOwner; }
    int levelOf(const string& user) const {
        if (user == owner()) return 2;
        for (const Item* at = this; at; at = at->parent) {
            auto it = at->shared.find(user);
            if (it != at->shared.end()) return it->second;
        }
        return 0;
    }
};

struct Link {
    const Item* item;
    string maker;
    int level, ends;

    int levelOn(const Item& asked, int now) const {
        if (now >= ends || !asked.isWithin(item)) return 0;
        return min(level, asked.levelOf(maker));
    }
};

class Drive {
    const Clock& clock;
    map<string, unique_ptr<Item>> items;
    map<string, Link> links;
    int made = 0;

    Item* find(const string& name) const {
        auto it = items.find(name);
        return it == items.end() ? nullptr : it->second.get();
    }
    bool canFill(const string& user, const string& folder) const {
        return can(user, folder, "write") && find(folder)->isFolder;
    }
    bool add(const string& user, const string& name, const string& folder, bool isFolder) {
        if (find(name) || !canFill(user, folder)) return false;
        items[name] = make_unique<Item>(name, isFolder, find(folder), "");
        return true;
    }

public:
    explicit Drive(const Clock& clock) : clock(clock) {}
    bool openSpace(const string& user, const string& folder) {
        if (find(folder)) return false;
        items[folder] = make_unique<Item>(folder, true, nullptr, user);
        return true;
    }
    bool addFolder(const string& user, const string& item, const string& folder) { return add(user, item, folder, true); }
    bool addFile(const string& user, const string& item, const string& folder) { return add(user, item, folder, false); }
    bool share(const string& user, const string& item, const string& other, const string& right) {
        Item* found = find(item);
        if (!found || found->owner() != user || other == user) return false;
        found->shared[other] = levelNamed(right);
        return true;
    }
    bool move(const string& user, const string& item, const string& folder) {
        if (!can(user, item, "write") || !canFill(user, folder)) return false;
        Item *found = find(item), *goal = find(folder);
        if (!found->parent || goal->isWithin(found)) return false;
        found->parent->inside.erase(item);
        found->parent = goal;
        goal->inside[item] = found;
        return true;
    }
    bool remove(const string& user, const string& item) {
        if (!can(user, item, "write")) return false;
        Item* found = find(item);
        for (auto it = links.begin(); it != links.end();)
            it = it->second.item->isWithin(found) ? links.erase(it) : std::next(it);
        if (found->parent) found->parent->inside.erase(item);
        vector<Item*> gone{found};
        for (size_t i = 0; i < gone.size(); i++)
            for (auto& [name, each] : gone[i]->inside) gone.push_back(each);
        for (size_t i = gone.size(); i-- > 0;) items.erase(items.find(gone[i]->name));
        return true;
    }
    bool can(const string& user, const string& item, const string& right) const {
        Item* found = find(item);
        return found && found->levelOf(user) >= levelNamed(right);
    }
    vector<string> namesIn(const string& user, const string& folder) const {
        vector<string> names;
        if (!can(user, folder, "read")) return names;
        for (auto& [name, item] : find(folder)->inside)
            if (item->levelOf(user) >= 1) names.push_back(name);
        return names;
    }
    string makeLink(const string& user, const string& item, const string& right, int minutes) {
        if (!can(user, item, right)) return "";
        string name = "link" + to_string(++made);
        links[name] = Link{find(item), user, levelNamed(right), clock.now() + minutes};
        return name;
    }
    bool cutLink(const string& user, const string& link) {
        auto it = links.find(link);
        if (it == links.end() || (user != it->second.maker && user != it->second.item->owner())) return false;
        links.erase(it);
        return true;
    }
    bool canByLink(const string& link, const string& item, const string& right) const {
        auto it = links.find(link);
        Item* asked = find(item);
        return it != links.end() && asked && it->second.levelOn(*asked, clock.now()) >= levelNamed(right);
    }
};

// ---- The program around your classes. ----
struct HandClock : Clock {
    int minute = 0;
    int now() const override { return minute; }
};

int main() {
    int q;
    cin >> q;
    HandClock clock;
    map<string, unique_ptr<Drive>> drives;
    drives["main"] = make_unique<Drive>(clock);
    Drive* d = drives["main"].get();
    while (q--) {
        string name, a, b, c, e;
        cin >> name >> a;
        if (name == "drive") {
            if (!drives.count(a)) drives[a] = make_unique<Drive>(clock);
            d = drives[a].get();
            continue;
        }
        if (name == "pass") {
            clock.minute += stoi(a);
            continue;
        }
        cin >> b;
        if (name == "names") {
            string line;
            for (auto& each : d->namesIn(a, b)) line += (line.empty() ? "" : " ") + each;
            cout << (line.empty() ? "-" : line) << "\n";
            continue;
        }
        if (name != "space" && name != "remove" && name != "cut") cin >> c;
        if (name == "share" || name == "link") cin >> e;
        if (name == "link") {
            string made = d->makeLink(a, b, c, stoi(e));
            cout << (made.empty() ? "denied" : made) << "\n";
            continue;
        }
        bool ok = name == "space" ? d->openSpace(a, b) : name == "folder" ? d->addFolder(a, b, c)
                : name == "file" ? d->addFile(a, b, c) : name == "share" ? d->share(a, b, c, e)
                : name == "move" ? d->move(a, b, c) : name == "remove" ? d->remove(a, b)
                : name == "can" ? d->can(a, b, c) : name == "cut" ? d->cutLink(a, b) : d->canByLink(a, b, c);
        cout << (ok ? "yes" : "no") << "\n";
    }
}
