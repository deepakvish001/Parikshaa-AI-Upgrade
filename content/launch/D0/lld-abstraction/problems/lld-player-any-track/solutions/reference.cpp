#include <bits/stdc++.h>
using namespace std;

struct Track {
    virtual ~Track() = default;
    virtual int seconds() const = 0;
    virtual int noteAt(int second) const = 0;
};

class PlainTrack : public Track {
    vector<int> notes;

public:
    explicit PlainTrack(const vector<int>& notes) : notes(notes) {}
    int seconds() const override { return notes.size(); }
    int noteAt(int second) const override { return notes[second]; }
};

class RunTrack : public Track {
    vector<int> packed;

public:
    explicit RunTrack(const vector<int>& packed) : packed(packed) {}
    int seconds() const override {
        int sum = 0;
        for (size_t i = 1; i < packed.size(); i += 2) sum += packed[i];
        return sum;
    }
    int noteAt(int second) const override {
        size_t i = 0;
        for (; second >= packed[i + 1]; i += 2) second -= packed[i + 1];
        return packed[i];
    }
};

class StepTrack : public Track {
    int first;
    vector<int> steps;

public:
    StepTrack(int first, const vector<int>& steps) : first(first), steps(steps) {}
    int seconds() const override { return 1 + steps.size(); }
    int noteAt(int second) const override { return accumulate(steps.begin(), steps.begin() + second, first); }
};

class Player {
    shared_ptr<Track> track;
    int place = 0;

public:
    void load(shared_ptr<Track> next) {
        track = move(next);
        place = 0;
    }
    vector<int> play(int count) {
        vector<int> notes;
        for (int k = min(count, left()); k > 0; k--) notes.push_back(track->noteAt(place++));
        return notes;
    }
    int left() const { return track ? track->seconds() - place : 0; }
    void rewind() { place = 0; }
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
