#include <bits/stdc++.h>
using namespace std;

struct Note {
    string id, author, topic;
    int stars = 0;
};

class NoteRepository {
    vector<Note> notes;

    template <class Fits>
    vector<Note> where(Fits fits) const {
        vector<Note> found;
        copy_if(notes.begin(), notes.end(), back_inserter(found), fits);
        return found;
    }

public:
    void save(const Note& note) {
        for (auto& n : notes)
            if (n.id == note.id) {
                n = note;
                return;
            }
        notes.push_back(note);
    }
    optional<Note> byId(const string& id) const {
        auto found = where([&](const Note& n) { return n.id == id; });
        return found.empty() ? nullopt : optional<Note>(found[0]);
    }
    bool remove(const string& id) {
        auto it = find_if(notes.begin(), notes.end(), [&](const Note& n) { return n.id == id; });
        if (it == notes.end()) return false;
        notes.erase(it);
        return true;
    }
    vector<Note> writtenBy(const string& author) const {
        return where([&](const Note& n) { return n.author == author; });
    }
    vector<Note> aboutTopic(const string& topic) const {
        return where([&](const Note& n) { return n.topic == topic; });
    }
    vector<Note> starredAtLeast(int stars) const {
        auto found = where([&](const Note& n) { return n.stars >= stars; });
        stable_sort(found.begin(), found.end(), [](const Note& a, const Note& b) { return a.stars > b.stars; });
        return found;
    }
};

// ---- The program around your classes. ----
void show(const vector<Note>& notes) {
    string line;
    for (const auto& n : notes) line += (line.empty() ? "" : " ") + n.id;
    cout << (line.empty() ? "-" : line) << "\n";
}

int main() {
    int q, stars;
    cin >> q;
    NoteRepository repo;
    Note last;
    while (q--) {
        string name, word;
        cin >> name;
        if (name == "save") {
            cin >> last.id >> last.author >> last.topic >> last.stars;
            repo.save(last);
        } else if (name == "touch") {
            cin >> last.stars;
        } else if (name == "top") {
            cin >> stars;
            show(repo.starredAtLeast(stars));
        } else {
            cin >> word;
            if (name == "peek" || name == "star") {
                cin >> stars;
                auto note = repo.byId(word);
                if (note) {
                    note->stars = stars;
                    if (name == "star") repo.save(*note);
                }
            } else if (name == "wipe") {
                auto notes = repo.writtenBy(word);
                for (auto& n : notes) n.stars = 0;
                notes.clear();
            } else if (name == "remove") {
                cout << (repo.remove(word) ? "yes" : "no") << "\n";
            } else if (name == "get") {
                auto n = repo.byId(word);
                if (n) cout << n->author << " " << n->topic << " " << n->stars << "\n";
                else cout << "none\n";
            } else {
                show(name == "by" ? repo.writtenBy(word) : repo.aboutTopic(word));
            }
        }
    }
}
