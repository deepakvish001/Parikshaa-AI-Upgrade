#include <bits/stdc++.h>
using namespace std;

struct Song {
    string name;
    int minutes;
};

struct SongFilter {
    virtual ~SongFilter() = default;
    virtual bool accepts(const Song& song) const = 0;
};

struct SongWalk {
    virtual ~SongWalk() = default;
    virtual bool hasNext() = 0;
    virtual string next() = 0;
};

class PlaylistWalk : public SongWalk {
public:
    bool hasNext() override { return false; } // TODO
    string next() override { return "none"; }
};

// The playlist lives longer than its walks.
class Playlist {
public:
    void add(const Song& song) {} // TODO
    unique_ptr<SongWalk> forward() const { return make_unique<PlaylistWalk>(); }
    unique_ptr<SongWalk> backward() const { return make_unique<PlaylistWalk>(); }
    unique_ptr<SongWalk> matching(shared_ptr<SongFilter> filter) const { return make_unique<PlaylistWalk>(); }
};

// ---- The program around your classes. ----
struct AtLeast : SongFilter {
    int minutes;
    explicit AtLeast(int minutes) : minutes(minutes) {}
    bool accepts(const Song& song) const override { return song.minutes >= minutes; }
};

struct StartsWith : SongFilter {
    char letter;
    explicit StartsWith(char letter) : letter(letter) {}
    bool accepts(const Song& song) const override { return song.name[0] == letter; }
};

unique_ptr<SongWalk> start(const Playlist& playlist) {
    string kind;
    cin >> kind;
    if (kind == "forward") return playlist.forward();
    if (kind == "backward") return playlist.backward();
    if (kind == "long") {
        int minutes;
        cin >> minutes;
        return playlist.matching(make_shared<AtLeast>(minutes));
    }

    char letter;
    cin >> letter;
    return playlist.matching(make_shared<StartsWith>(letter));
}

int main() {
    int q;
    cin >> q;
    Playlist playlist;
    while (q--) {
        string name, line;
        cin >> name;
        if (name == "add") {
            Song song;
            cin >> song.name >> song.minutes;
            playlist.add(song);
            continue;
        }
        if (name == "walk") {
            auto walk = start(playlist);
            while (walk->hasNext() && walk->hasNext()) line += " " + walk->next();
        } else {
            int k;
            cin >> k;
            auto walk = start(playlist);
            while (k--) line += " " + walk->next();
        }
        cout << (line.empty() ? "-" : line.substr(1)) << "\n";
    }
}
