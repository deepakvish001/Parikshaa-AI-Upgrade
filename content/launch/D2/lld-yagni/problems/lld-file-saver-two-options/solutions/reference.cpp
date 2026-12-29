#include <bits/stdc++.h>
using namespace std;

struct Drive {
    virtual ~Drive() = default;
    virtual bool has(const string& path) const = 0;
    virtual void write(const string& path, const string& text) = 0;
};

class FileSaver {
    shared_ptr<Drive> drive;
    string folder;
    bool replaces;

public:
    explicit FileSaver(shared_ptr<Drive> drive, string folder = "docs", bool replace = true)
        : drive(move(drive)), folder(move(folder)), replaces(replace) {}

    string save(const string& name, const string& text) {
        string first = folder + "/" + name, path = first;
        for (int number = 2; !replaces && drive->has(path); number++) path = first + "-" + to_string(number);
        drive->write(path, text);
        return path;
    }
};

// ---- The program around your classes. ----
struct MemoryDrive : Drive {
    unordered_map<string, string> files;
    int writes = 0;
    bool has(const string& path) const override { return files.count(path) > 0; }
    void write(const string& path, const string& text) override {
        files[path] = text;
        writes++;
    }
};

int main() {
    string row;
    getline(cin, row);
    auto drive = make_shared<MemoryDrive>();
    map<string, shared_ptr<FileSaver>> savers;
    for (int q = stoi(row); q > 0; q--) {
        getline(cin, row);
        istringstream in(row);
        string command, a, b, c;
        in >> command >> a;
        if (command == "saver") {
            if (!(in >> b)) savers[a] = make_shared<FileSaver>(drive);
            else if (!(in >> c)) savers[a] = make_shared<FileSaver>(drive, b);
            else savers[a] = make_shared<FileSaver>(drive, b, c == "replace");
        } else if (command == "save") {
            in >> b >> ws;
            getline(in, c);
            cout << savers[a]->save(b, c) << "\n";
        } else if (command == "put") {
            in >> ws;
            getline(in, c);
            drive->files[a] = c;
        } else if (command == "delete") drive->files.erase(a);
        else if (command == "read") cout << (drive->has(a) ? drive->files[a] : "-") << "\n";
        else cout << drive->writes << "\n";
    }
}
