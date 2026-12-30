#include <bits/stdc++.h>
using namespace std;

class PdfShelf {
    struct Pdf {
        string name;
        long long size;
        string copy;
    };

    long long budget, bytes = 0;
    list<Pdf> kept;  // the oldest use first
    unordered_map<string, list<Pdf>::iterator> at;

    // The only way out, so the sum of bytes always fits what is there.
    void remove(const string& name) {
        auto it = at.find(name);
        bytes -= it->second->size;
        kept.erase(it->second);
        at.erase(it);
    }

public:
    PdfShelf(long long budget) : budget(budget) {}

    optional<string> get(const string& name) {
        auto it = at.find(name);
        if (it == at.end()) return nullopt;
        kept.splice(kept.end(), kept, it->second);
        return it->second->copy;
    }

    vector<string> put(const string& name, long long size, const string& copy) {
        if (at.count(name)) remove(name);
        if (size > budget) return {};
        vector<string> evicted;
        while (bytes + size > budget) {
            evicted.push_back(kept.front().name);
            remove(evicted.back());
        }
        at[name] = kept.insert(kept.end(), {name, size, copy});
        bytes += size;
        return evicted;
    }

    long long used() { return bytes; }
};

// ---- The program around your class. ----
int main() {
    int q;
    long long budget;
    cin >> q >> budget;
    PdfShelf shelf(budget);
    for (int i = 1; i < q; i++) {
        string kind, name, copy;
        long long size;
        cin >> kind;
        if (kind == "put") {
            cin >> name >> size >> copy;
            vector<string> evicted = shelf.put(name, size, copy);
            cout << "evicted";
            for (auto& gone : evicted) cout << " " << gone;
            cout << (evicted.empty() ? " nobody\n" : "\n");
        } else if (kind == "get") {
            cin >> name;
            cout << shelf.get(name).value_or("miss") << "\n";
        } else {
            cout << shelf.used() << "\n";
        }
    }
}
