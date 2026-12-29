#include <bits/stdc++.h>
using namespace std;

struct Note {
    string id, author, topic;
    int stars = 0;
};

class NoteRepository {
public:
    void save(const Note& note) {} // TODO
    optional<Note> byId(const string& id) const { return nullopt; }
    bool remove(const string& id) { return false; }
    vector<Note> writtenBy(const string& author) const { return {}; }
    vector<Note> aboutTopic(const string& topic) const { return {}; }
    vector<Note> starredAtLeast(int stars) const { return {}; }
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
