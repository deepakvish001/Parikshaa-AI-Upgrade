#include <bits/stdc++.h>
using namespace std;

class Catalogue {
    // TODO: add classes of your own where they help
public:
    bool addArtist(const string& name) { return false; }
    bool addAlbum(const string& title, const string& artist) { return false; }
    bool addCompilation(const string& title) { return false; }
    bool addTrack(const string& track, const string& album) { return false; }
    bool addGuest(const string& track, const string& artist) { return false; }
    bool include(const string& track, const string& compilation) { return false; }
    bool deleteAlbum(const string& title) { return false; }
    bool deleteArtist(const string& name) { return false; }
    vector<string> tracks(const string& title) const { return {}; }
    vector<string> artists(const string& track) const { return {}; }
    vector<string> albums(const string& artist) const { return {}; }
    vector<string> allTracks() const { return {}; }
    bool hasAlbum(const string& title) const { return false; }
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
