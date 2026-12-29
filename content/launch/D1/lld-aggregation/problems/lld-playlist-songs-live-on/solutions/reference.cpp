#include <bits/stdc++.h>
using namespace std;

class Song {
    string title_;
    int seconds_, plays_ = 0;

public:
    Song(string title, int seconds) : title_(move(title)), seconds_(seconds) {}
    string title() const { return title_; }
    int seconds() const { return seconds_; }
    void play() { plays_++; }
    int plays() const { return plays_; }
};

class Playlist {
    vector<shared_ptr<Song>> songs;

public:
    void add(shared_ptr<Song> song) { songs.push_back(move(song)); }
    int length() const {
        int sum = 0;
        for (const auto& song : songs) sum += song->seconds();
        return sum;
    }
    void playAll() {
        for (const auto& song : songs) song->play();
    }
};

// ---- The program around your classes. ----
int main() {
    int q;
    cin >> q;
    map<string, shared_ptr<Song>> songs;
    map<string, unique_ptr<Playlist>> lists;
    while (q--) {
        string name, a, b;
        cin >> name >> a;
        if (name == "song") {
            int seconds;
            cin >> seconds;
            if (songs.count(a)) cout << "taken\n";
            else songs[a] = make_shared<Song>(a, seconds);
        } else if (name == "list") {
            if (lists.count(a)) cout << "taken\n";
            else lists[a] = make_unique<Playlist>();
        } else if (name == "play" || name == "plays") {
            if (!songs.count(a)) cout << "unknown\n";
            else if (name == "play") songs[a]->play();
            else cout << songs[a]->plays() << "\n";
        } else {
            if (name == "add") cin >> b;
            if (!lists.count(a) || (name == "add" && !songs.count(b))) cout << "unknown\n";
            else if (name == "add") lists[a]->add(songs[b]);
            else if (name == "playall") lists[a]->playAll();
            else if (name == "length") cout << lists[a]->length() << "\n";
            else lists.erase(a);
        }
    }
}
