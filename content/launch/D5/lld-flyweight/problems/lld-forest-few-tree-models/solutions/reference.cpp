#include <bits/stdc++.h>
using namespace std;

struct TreeModel {
    virtual ~TreeModel() = default;
    virtual string draw(int x, int y, int height) const = 0;
};

struct Loader {
    virtual ~Loader() = default;
    virtual shared_ptr<TreeModel> load(const string& species, const string& colour) = 0;
};

class ModelStore {
    shared_ptr<Loader> loader;
    map<pair<string, string>, shared_ptr<TreeModel>> models;

public:
    explicit ModelStore(shared_ptr<Loader> loader) : loader(loader) {}
    shared_ptr<TreeModel> get(const string& species, const string& colour) {
        auto& model = models[{species, colour}];
        if (!model) model = loader->load(species, colour);
        return model;
    }
    int made() const { return (int)models.size(); }
};

struct Tree {
    int x, y;
    string species, colour;
    int height;
};

class Forest {
    shared_ptr<ModelStore> store;
    vector<Tree> trees;
    int shown = 0;

    vector<Tree>::iterator at(int x, int y) {
        return find_if(trees.begin(), trees.end(), [&](const Tree& t) { return t.x == x && t.y == y; });
    }

public:
    explicit Forest(shared_ptr<ModelStore> store) : store(store) {}
    bool plant(int x, int y, const string& species, const string& colour, int height) {
        if (at(x, y) != trees.end()) return false;
        trees.push_back(Tree{x, y, species, colour, height});
        return true;
    }
    bool cut(int x, int y) {
        auto it = at(x, y);
        if (it == trees.end()) return false;
        trees.erase(it);
        return true;
    }
    void grow(int by) {
        for (Tree& t : trees) t.height += by;
    }
    vector<string> draw(int x1, int y1, int x2, int y2) {
        vector<string> texts;
        for (const Tree& t : trees)
            if (x1 <= t.x && t.x <= x2 && y1 <= t.y && t.y <= y2)
                texts.push_back(store->get(t.species, t.colour)->draw(t.x, t.y, t.height));
        shown += (int)texts.size();
        return texts;
    }
    int drawn() const { return shown; }
};

// ---- The program around your classes. ----
string place(int x, int y, int height) {
    return "@" + to_string(x) + "," + to_string(y) + "," + to_string(height);
}

struct Full : TreeModel {
    string name;
    explicit Full(string name) : name(name) {}
    string draw(int x, int y, int height) const override { return name + place(x, y, height); }
};

struct Shadow : TreeModel {
    string draw(int x, int y, int height) const override { return "shadow" + place(x, y, height / 2); }
};

struct NotingLoader : Loader {
    vector<string> notes;
    shared_ptr<TreeModel> load(const string& species, const string& colour) override {
        notes.push_back(species + ":" + colour);
        if (colour == "black") return make_shared<Shadow>();
        return make_shared<Full>(colour + "-" + species);
    }
};

void show(const vector<string>& words) {
    if (words.empty()) cout << "-";
    for (size_t i = 0; i < words.size(); i++) cout << (i ? " " : "") << words[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    auto loader = make_shared<NotingLoader>();
    auto store = make_shared<ModelStore>(loader);
    map<string, shared_ptr<Forest>> forests;
    auto forest = forests["home"] = make_shared<Forest>(store);
    while (q--) {
        string name, a, b;
        int x, y, z, w;
        cin >> name;
        if (name == "forest") {
            cin >> a;
            if (!forests.count(a)) forests[a] = make_shared<Forest>(store);
            forest = forests[a];
        }
        else if (name == "plant") { cin >> x >> y >> a >> b >> z; cout << (forest->plant(x, y, a, b, z) ? "yes" : "no") << "\n"; }
        else if (name == "cut") { cin >> x >> y; cout << (forest->cut(x, y) ? "yes" : "no") << "\n"; }
        else if (name == "grow") { cin >> x; forest->grow(x); }
        else if (name == "counts") cout << store->made() << " " << forest->drawn() << "\n";
        else if (name == "draw") { cin >> x >> y >> z >> w; show(forest->draw(x, y, z, w)); }
        else show(loader->notes);
    }
}
