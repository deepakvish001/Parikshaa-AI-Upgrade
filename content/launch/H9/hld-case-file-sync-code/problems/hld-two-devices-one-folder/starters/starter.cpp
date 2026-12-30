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
public:
    Folder() {
        // TODO: the blocks, the counter, and what you must know about each file
    }

    void give(const string& block) {
    }

    Answer push(const string& laptop, const string& name, int base, const Blocks& blocks) {
        return {"same", name, 0};
    }

    vector<Change> changes(int since) {
        return {};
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
