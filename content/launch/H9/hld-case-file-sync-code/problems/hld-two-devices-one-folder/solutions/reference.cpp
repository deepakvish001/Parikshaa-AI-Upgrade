#include <bits/stdc++.h>
using namespace std;

using Blocks = optional<vector<string>>;  // nullopt: the file is deleted

// What push returns: "need" comes with missing, every other word with name and version.
struct Answer {
    string word, name;
    int version = 0;
    vector<string> missing = {};
};

// One line of changes.
struct Change {
    int version;
    string name;
    Blocks blocks;
};

class Folder {
    struct Stored {
        int version = 0;
        string laptop;
        Blocks blocks;
    };

    set<string> held;
    map<string, Stored> files;
    int counter = 0;

    // The only place where a file changes, so every change gets a version and an author.
    int store(const string& laptop, const string& name, const Blocks& blocks) {
        files[name] = {++counter, laptop, blocks};
        return counter;
    }

public:
    void give(const string& block) {
        held.insert(block);
    }

    Answer push(const string& laptop, const string& name, int base, const Blocks& blocks) {
        vector<string> missing;
        if (blocks)
            for (const string& block : *blocks)
                if (!held.count(block) && !count(missing.begin(), missing.end(), block)) missing.push_back(block);
        if (!missing.empty()) return {"need", "", 0, missing};

        Stored file = files.count(name) ? files[name] : Stored{};
        if (file.blocks == blocks) return {"same", name, file.version};
        if (base == file.version || file.laptop == laptop) return {"saved", name, store(laptop, name, blocks)};

        // Another laptop changed the file in between.
        if (!blocks) return {"kept", name, file.version};
        if (!file.blocks) return {"saved", name, store(laptop, name, blocks)};
        for (int k = 1;; k++) {
            string copy = name + "~" + laptop + "~" + to_string(k);
            if (!files.count(copy)) return {"copy", copy, store(laptop, copy, blocks)};
            if (files[copy].blocks == blocks) return {"copy", copy, files[copy].version};
        }
    }

    vector<Change> changes(int since) {
        vector<Change> news;
        for (auto& [name, file] : files)
            if (file.version > since) news.push_back({file.version, name, file.blocks});
        sort(news.begin(), news.end(), [](const Change& a, const Change& b) { return a.version < b.version; });
        return news;
    }
};

// ---- The program around your class: the laptops and the line. ----
struct Laptop {
    struct Copy {
        int version = 0;  // the version it is based on
        Blocks blocks;
    };

    string name;
    map<string, Copy> files;
    set<string> unsent;
    int last = 0;

    void change(const string& file, const Blocks& blocks) {
        files[file].blocks = blocks;
        unsent.insert(file);
    }

    void pushAll(Folder& folder) {
        for (const string& file : unsent) {
            const Copy& own = files[file];
            size_t gave = 0;
            Answer answer = folder.push(name, file, own.version, own.blocks);
            if (answer.word == "need") {
                for (const string& block : answer.missing) folder.give(block);
                gave = answer.missing.size();
                answer = folder.push(name, file, own.version, own.blocks);
            }
            cout << name << " " << answer.word << " " << answer.name << " " << answer.version << " gave " << gave << "\n";
        }
    }

    void sync(Folder& folder) {
        pushAll(folder);
        unsent.clear();
        for (const Change& change : folder.changes(last)) {
            files[change.name] = {change.version, change.blocks};
            last = change.version;
        }
        string shown;
        for (auto& [file, own] : files) {
            if (!own.blocks) continue;
            shown += " " + file + ":" + to_string(own.version);
            for (size_t i = 0; i < own.blocks->size(); i++) shown += (i == 0 ? ":" : ",") + (*own.blocks)[i];
        }
        cout << name << " has" << (shown.empty() ? " nothing" : shown) << "\n";
    }
};

int main() {
    int q;
    cin >> q;
    Folder folder;
    map<string, Laptop> laptops;
    while (q-- > 0) {
        string word, who, file, list;
        cin >> word >> who;
        Laptop& laptop = laptops[who];
        laptop.name = who;
        if (word == "edit") {
            cin >> file >> list;
            vector<string> blocks;
            istringstream parts(list);
            for (string block; getline(parts, block, ',');) blocks.push_back(block);
            laptop.change(file, blocks);
        } else if (word == "del") {
            cin >> file;
            laptop.change(file, nullopt);
        } else if (word == "sync") {
            laptop.sync(folder);
        } else {
            laptop.pushAll(folder);
            cout << who << " lost\n";
        }
    }
}
