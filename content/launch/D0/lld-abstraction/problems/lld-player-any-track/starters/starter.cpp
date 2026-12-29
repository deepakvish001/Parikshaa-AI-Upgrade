#include <bits/stdc++.h>
using namespace std;

struct Track {
    virtual ~Track() = default;
    virtual int seconds() const = 0;
    virtual int noteAt(int second) const = 0;
};

class PlainTrack : public Track {
public:
    explicit PlainTrack(const vector<int>& notes) {} // TODO
    int seconds() const override { return 0; }
    int noteAt(int second) const override { return 0; }
};

class RunTrack : public Track {
public:
    explicit RunTrack(const vector<int>& packed) {}
    int seconds() const override { return 0; }
    int noteAt(int second) const override { return 0; }
};

class StepTrack : public Track {
public:
    StepTrack(int first, const vector<int>& steps) {}
    int seconds() const override { return 0; }
    int noteAt(int second) const override { return 0; }
};

class Player {
public:
    void load(shared_ptr<Track> track) {}
    vector<int> play(int count) { return {}; }
    int left() const { return 0; }
    void rewind() {}
};

// ---- The program around your classes. ----
class LoopTrack : public Track {
    shared_ptr<Track> track;
    int times;

public:
    LoopTrack(shared_ptr<Track> track, int times) : track(track), times(times) {}
    int seconds() const override { return track->seconds() * times; }
    int noteAt(int second) const override { return track->noteAt(second % track->seconds()); }
};

int main() {
    int q;
    cin >> q;
    cin.ignore();
    map<string, shared_ptr<Track>> shelf;
    map<string, Player> players;
    while (q--) {
        string row, name, who, other;
        getline(cin, row);
        stringstream words(row);
        words >> name >> who;
        if (name == "loop" || name == "load") words >> other;
        vector<int> a;
        for (int x; words >> x;) a.push_back(x);
        if (name == "plain") shelf[who] = make_shared<PlainTrack>(a);
        else if (name == "runs") shelf[who] = make_shared<RunTrack>(a);
        else if (name == "steps") shelf[who] = make_shared<StepTrack>(a[0], vector<int>(a.begin() + 1, a.end()));
        else if (name == "loop") shelf[who] = make_shared<LoopTrack>(shelf[other], a[0]);
        else if (name == "load") players[who].load(shelf[other]);
        else if (name == "rewind") players[who].rewind();
        else if (name == "left") cout << players[who].left() << "\n";
        else {
            string line;
            for (int note : players[who].play(a[0])) line += (line.empty() ? "" : " ") + to_string(note);
            cout << (line.empty() ? "-" : line) << "\n";
        }
    }
}
