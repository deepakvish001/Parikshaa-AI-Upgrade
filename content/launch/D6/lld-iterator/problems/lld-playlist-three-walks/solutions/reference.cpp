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

struct EverySong : SongFilter {
    bool accepts(const Song&) const override { return true; }
};

class PlaylistWalk : public SongWalk {
    const vector<Song>& songs;
    int at, step;
    shared_ptr<SongFilter> filter;

    bool inside() const { return at >= 0 && at < (int)songs.size(); }

public:
    PlaylistWalk(const vector<Song>& songs, int start, int step, shared_ptr<SongFilter> filter)
        : songs(songs), at(start), step(step), filter(move(filter)) {}
    bool hasNext() override {
        while (inside() && !filter->accepts(songs[at])) at += step;
        return inside();
    }
    string next() override {
        if (!hasNext()) return "none";
        const Song& song = songs[at];
        at += step;
        return song.name;
    }
};

// The playlist lives longer than its walks.
class Playlist {
    vector<Song> songs;

public:
    void add(const Song& song) { songs.push_back(song); }
    unique_ptr<SongWalk> forward() const { return matching(make_shared<EverySong>()); }
    unique_ptr<SongWalk> backward() const {
        return make_unique<PlaylistWalk>(songs, (int)songs.size() - 1, -1, make_shared<EverySong>());
    }
    unique_ptr<SongWalk> matching(shared_ptr<SongFilter> filter) const {
        return make_unique<PlaylistWalk>(songs, 0, 1, move(filter));
    }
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
