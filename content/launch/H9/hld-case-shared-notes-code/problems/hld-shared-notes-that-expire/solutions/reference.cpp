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
    struct Note {
        int end, views;  // views 0: no limit
        int number;      // of its text on the shelf
    };
    using End = pair<int, string>;

    Shelf& shelf;
    unordered_map<string, Note> notes;
    unordered_map<string, int> numbers;  // text -> its number on the shelf
    unordered_map<int, int> users;       // number -> how many notes point to it
    priority_queue<End, vector<End>, greater<End>> ends;  // the earliest first; some are out of date

    // Takes the note out; its text leaves the shelf with the last note that uses it.
    void let_go(const string& name) {
        int number = notes[name].number;
        notes.erase(name);
        if (--users[number] == 0) {
            users.erase(number);
            numbers.erase(*shelf.get(number));
            shelf.drop(number);
        }
    }

    // The live note with this name, or nullptr. A note found past its end is let go.
    Note* live(int now, const string& name) {
        auto it = notes.find(name);
        if (it == notes.end()) return nullptr;
        if (it->second.end > now) return &it->second;
        let_go(name);
        return nullptr;
    }

public:
    Notes(Shelf& shelf) : shelf(shelf) {}

    bool add(int now, const string& name, const string& text, int life, int views) {
        if (live(now, name)) return false;
        if (!numbers.count(text)) numbers[text] = shelf.put(text);
        int number = numbers[text];
        users[number]++;
        notes[name] = {now + life, views, number};
        ends.push({now + life, name});
        return true;
    }

    optional<string> open(int now, const string& name) {
        Note* note = live(now, name);
        if (!note) return nullopt;
        optional<string> text = shelf.get(note->number);
        if (note->views > 0 && --note->views == 0) let_go(name);
        return text;
    }

    bool keep(int now, const string& name, int life) {
        Note* note = live(now, name);
        if (!note) return false;
        note->end = now + life;
        ends.push({now + life, name});
        return true;
    }

    void sweep(int now) {
        while (!ends.empty() && ends.top().first <= now) {
            string name = ends.top().second;
            ends.pop();
            live(now, name);
        }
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
