#include <bits/stdc++.h>
using namespace std;

struct SongWalk {
    virtual ~SongWalk() = default;
    virtual bool hasNext() = 0;
    virtual string next() = 0;
};

struct Entry {
    virtual ~Entry() = default;
    virtual unique_ptr<SongWalk> walk() const = 0;
};

class OneSongWalk : public SongWalk {
    string name;
    bool given = false;

public:
    explicit OneSongWalk(const string& name) : name(name) {}
    bool hasNext() override { return !given; }
    string next() override {
        if (given) return "none";
        given = true;
        return name;
    }
};

// The library lives longer than its walks.
class Song : public Entry {
    string name;

public:
    explicit Song(const string& name) : name(name) {}
    unique_ptr<SongWalk> walk() const override { return make_unique<OneSongWalk>(name); }
};

class FolderWalk : public SongWalk {
    const vector<shared_ptr<Entry>>& entries;
    size_t place = 0;
    unique_ptr<SongWalk> current;

public:
    explicit FolderWalk(const vector<shared_ptr<Entry>>& entries) : entries(entries) {}
    bool hasNext() override {
        while (!current || !current->hasNext()) {
            if (place == entries.size()) return false;
            current = entries[place++]->walk();
        }
        return true;
    }
    string next() override { return hasNext() ? current->next() : "none"; }
};

class Folder : public Entry {
    vector<shared_ptr<Entry>> entries;

public:
    void add(shared_ptr<Entry> entry) { entries.push_back(move(entry)); }
    unique_ptr<SongWalk> walk() const override { return make_unique<FolderWalk>(entries); }
};

// ---- The program around your classes. ----
string logged;

struct RemoteWalk : SongWalk {
    string name;
    int size, at = 0;
    RemoteWalk(const string& name, int size) : name(name), size(size) {}
    bool hasNext() override { return at < size; }
    string next() override {
        if (at == size) return "none";
        string song = name + "-" + to_string(++at);
        logged += " take:" + song;
        return song;
    }
};

struct Remote : Entry {
    string name;
    int size;
    Remote(const string& name, int size) : name(name), size(size) {}
    unique_ptr<SongWalk> walk() const override {
        logged += " open:" + name;
        return make_unique<RemoteWalk>(name, size);
    }
};

int main() {
    int q, k;
    cin >> q;
    map<string, shared_ptr<Folder>> folders;
    map<string, unique_ptr<SongWalk>> walks;
    folders["lib"] = make_shared<Folder>();
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name == "folder" || name == "song" || name == "remote") {
            walks.clear();
            cin >> a >> b;
            if (name == "folder") {
                folders[b] = make_shared<Folder>();
                folders[a]->add(folders[b]);
            } else if (name == "song") {
                folders[a]->add(make_shared<Song>(b));
            } else {
                cin >> k;
                folders[a]->add(make_shared<Remote>(b, k));
            }
        } else if (name == "walk") {
            cin >> a >> b;
            walks[a] = folders[b]->walk();
        } else if (name == "more") {
            cin >> a;
            cout << (walks[a]->hasNext() ? "yes" : "no") << "\n";
        } else if (name == "next") {
            cin >> a >> k;
            for (int i = 0; i < k; i++) cout << (i ? " " : "") << walks[a]->next();
            cout << "\n";
        } else {
            cout << (logged.empty() ? "-" : logged.substr(1)) << "\n";
            logged.clear();
        }
    }
}
