#include <bits/stdc++.h>
using namespace std;

// Given: holds texts by number. It does not look whether a text is there already.
class Shelf {
    int last = 0;

public:
    unordered_map<int, string> texts;

    int put(const string& text) {
        texts[++last] = text;
        return last;
    }

    // The text, or nullopt if it was dropped.
    optional<string> get(int number) const {
        auto it = texts.find(number);
        if (it == texts.end()) return nullopt;
        return it->second;
    }

    void drop(int number) { texts.erase(number); }
};

class Notes {
public:
    Notes(Shelf& shelf) {
        // TODO: keep what you need
    }

    bool add(int now, const string& name, const string& text, int life, int views) {
        return true;
    }

    optional<string> open(int now, const string& name) {
        return nullopt;
    }

    bool keep(int now, const string& name, int life) {
        return false;
    }

    void sweep(int now) {
    }
};

// ---- The program around your class. ----
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    Shelf shelf;
    Notes notes(shelf);
    while (q-- > 0) {
        string word, name, text;
        int now, life, views;
        cin >> word >> now;
        if (word == "add") {
            cin >> name >> text >> life >> views;
            cout << (notes.add(now, name, text, life, views) ? "added\n" : "busy\n");
        } else if (word == "open") {
            cin >> name;
            cout << notes.open(now, name).value_or("none") << "\n";
        } else if (word == "keep") {
            cin >> name >> life;
            cout << (notes.keep(now, name, life) ? "kept\n" : "none\n");
        } else {
            notes.sweep(now);
            size_t letters = 0;
            for (auto& [number, kept] : shelf.texts) letters += kept.size();
            cout << shelf.texts.size() << " " << letters << "\n";
        }
    }
}
