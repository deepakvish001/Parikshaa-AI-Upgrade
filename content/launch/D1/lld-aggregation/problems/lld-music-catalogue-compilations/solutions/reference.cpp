#include <bits/stdc++.h>
using namespace std;

template <class T>
bool has(const vector<T>& row, const T& thing) { return find(row.begin(), row.end(), thing) != row.end(); }

template <class T>
void drop(vector<T>& row, const T& thing) { row.erase(remove(row.begin(), row.end(), thing), row.end()); }

struct Track {
    string name;
    vector<string> artists;
};

struct Album {
    string name, owner;  // owner "": a compilation
    vector<Track*> tracks;
    bool isBy(const string& artist) const {
        if (owner == artist) return true;
        for (const Track* track : tracks)
            if (has(track->artists, artist)) return true;
        return false;
    }
};

class Catalogue {
    set<string> people;
    vector<unique_ptr<Album>> shelf;  // in order of adding
    vector<unique_ptr<Track>> songs;

    template <class T>
    static T* named(const vector<unique_ptr<T>>& row, const string& name) {
        for (const auto& thing : row)
            if (thing->name == name) return thing.get();
        return nullptr;
    }
    template <class T, class F>
    static void eraseIf(vector<unique_ptr<T>>& row, F gone) {
        row.erase(remove_if(row.begin(), row.end(), [&](const auto& thing) { return gone(*thing); }), row.end());
    }
    bool add(const string& title, const string& owner) {
        if (hasAlbum(title)) return false;
        shelf.push_back(make_unique<Album>(Album{title, owner, {}}));
        return true;
    }
    void cleanUp() {
        vector<Track*> dead;
        for (const auto& track : songs) {
            bool home = false;
            for (const auto& album : shelf) home = home || has(album->tracks, track.get());
            if (!home || track->artists.empty()) dead.push_back(track.get());
        }
        eraseIf(shelf, [&](Album& album) {
            size_t before = album.tracks.size();
            for (Track* track : dead) drop(album.tracks, track);
            return before > 0 && album.tracks.empty();
        });
        eraseIf(songs, [&](Track& track) { return has(dead, &track); });
    }

public:
    bool addArtist(const string& name) { return people.insert(name).second; }
    bool addAlbum(const string& title, const string& artist) { return people.count(artist) && add(title, artist); }
    bool addCompilation(const string& title) { return add(title, ""); }
    bool addTrack(const string& track, const string& album) {
        Album* home = named(shelf, album);
        if (named(songs, track) || !home || home->owner.empty()) return false;
        songs.push_back(make_unique<Track>(Track{track, {home->owner}}));
        home->tracks.push_back(songs.back().get());
        return true;
    }
    bool addGuest(const string& track, const string& artist) {
        Track* found = named(songs, track);
        if (!found || !people.count(artist) || has(found->artists, artist)) return false;
        found->artists.push_back(artist);
        return true;
    }
    bool include(const string& track, const string& compilation) {
        Track* found = named(songs, track);
        Album* album = named(shelf, compilation);
        if (!found || !album || !album->owner.empty() || has(album->tracks, found)) return false;
        album->tracks.push_back(found);
        return true;
    }
    bool deleteAlbum(const string& title) {
        if (!hasAlbum(title)) return false;
        eraseIf(shelf, [&](Album& album) { return album.name == title; });
        cleanUp();
        return true;
    }
    bool deleteArtist(const string& name) {
        if (!people.erase(name)) return false;
        eraseIf(shelf, [&](Album& album) { return album.owner == name; });
        for (const auto& track : songs) drop(track->artists, name);
        cleanUp();
        return true;
    }
    vector<string> tracks(const string& title) const {
        vector<string> names;
        if (const Album* album = named(shelf, title))
            for (const Track* track : album->tracks) names.push_back(track->name);
        return names;
    }
    vector<string> artists(const string& track) const {
        const Track* found = named(songs, track);
        return found ? found->artists : vector<string>();
    }
    vector<string> albums(const string& artist) const {
        vector<string> titles;
        for (const auto& album : shelf)
            if (album->isBy(artist)) titles.push_back(album->name);
        return titles;
    }
    vector<string> allTracks() const {
        vector<string> names;
        for (const auto& track : songs) names.push_back(track->name);
        return names;
    }
    bool hasAlbum(const string& title) const { return named(shelf, title) != nullptr; }
};

// ---- The program around your class. ----
void say(bool answer) { cout << (answer ? "yes\n" : "no\n"); }

void say(const vector<string>& names) {
    if (names.empty()) cout << "-";
    for (size_t i = 0; i < names.size(); i++) cout << (i ? " " : "") << names[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    Catalogue both[2];
    Catalogue* now = &both[0];
    while (q--) {
        string name, a, b;
        cin >> name;
        if (name != "all") cin >> a;
        if (name == "album" || name == "track" || name == "guest" || name == "include") cin >> b;
        if (name == "use") now = &both[a == "1" ? 0 : 1];
        else if (name == "artist") say(now->addArtist(a));
        else if (name == "album") say(now->addAlbum(a, b));
        else if (name == "comp") say(now->addCompilation(a));
        else if (name == "track") say(now->addTrack(a, b));
        else if (name == "guest") say(now->addGuest(a, b));
        else if (name == "include") say(now->include(a, b));
        else if (name == "delalbum") say(now->deleteAlbum(a));
        else if (name == "delartist") say(now->deleteArtist(a));
        else if (name == "tracks") say(now->tracks(a));
        else if (name == "artists") say(now->artists(a));
        else if (name == "albums") say(now->albums(a));
        else if (name == "all") say(now->allTracks());
        else say(now->hasAlbum(a));
    }
}
