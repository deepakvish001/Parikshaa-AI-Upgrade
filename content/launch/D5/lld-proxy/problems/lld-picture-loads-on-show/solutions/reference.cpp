#include <bits/stdc++.h>
using namespace std;

struct Picture {
    virtual ~Picture() = default;
    virtual string name() const = 0;
    virtual string show() = 0;
    virtual bool isReady() const = 0;
};

struct Loader {
    virtual ~Loader() = default;
    virtual int load(const string& name) = 0;
};

class LazyPicture : public Picture {
    string title;
    shared_ptr<Loader> loader;
    bool ready = false;
    int size = 0;

public:
    LazyPicture(string name, shared_ptr<Loader> loader) : title(move(name)), loader(move(loader)) {}
    string name() const override { return title; }
    string show() override {
        if (!ready) {
            size = loader->load(title);
            ready = true;
        }
        return title + " " + to_string(size);
    }
    bool isReady() const override { return ready; }
};

// ---- The program around your classes. ----
struct Disk : Loader {
    map<string, int> files;
    vector<string> log;
    int load(const string& name) override {
        log.push_back(name);
        return files.count(name) ? files[name] : 0;
    }
};

class PlainPicture : public Picture {
    string title;
    int size;

public:
    PlainPicture(const string& name, shared_ptr<Loader> loader) : title(name), size(loader->load(name)) {}
    string name() const override { return title; }
    string show() override { return title + " " + to_string(size); }
    bool isReady() const override { return true; }
};

int main() {
    int q;
    cin >> q;
    auto disk = make_shared<Disk>();
    vector<shared_ptr<Picture>> album;
    while (q--) {
        string cmd, name;
        int i;
        cin >> cmd;
        if (cmd == "file") { cin >> name >> i; disk->files[name] = i; }
        else if (cmd == "add") { cin >> name; album.push_back(make_shared<LazyPicture>(name, disk)); }
        else if (cmd == "plain") { cin >> name; album.push_back(make_shared<PlainPicture>(name, disk)); }
        else if (cmd == "name") { cin >> i; cout << album[i - 1]->name() << "\n"; }
        else if (cmd == "show") { cin >> i; cout << album[i - 1]->show() << "\n"; }
        else if (cmd == "ready") { cin >> i; cout << (album[i - 1]->isReady() ? "yes" : "no") << "\n"; }
        else {
            if (disk->log.empty()) cout << "-";
            for (size_t k = 0; k < disk->log.size(); k++) cout << (k ? " " : "") << disk->log[k];
            cout << "\n";
            disk->log.clear();
        }
    }
}
