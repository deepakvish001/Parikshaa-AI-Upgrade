#include <bits/stdc++.h>
using namespace std;

// The tracking service did not answer.
struct TrackDown : exception {};

class Board {
    map<string, int> timetable;

public:
    Board(function<int(const string&)> track, const map<string, int>& timetable, int fresh, int stale, int pause) : timetable(timetable) {
        // TODO: keep what you need
    }

    pair<int, string> minutes(int now, const string& stop) {
        return {timetable.at(stop), "default"};
    }
};

// ---- The program around your class. ----
int main() {
    int q, fresh, stale, pause;
    cin >> q >> fresh >> stale >> pause >> ws;
    string line, word;
    getline(cin, line);
    istringstream words(line);
    map<string, int> timetable;
    while (words >> word) timetable[word.substr(0, word.find('='))] = stoi(word.substr(word.find('=') + 1));

    string stop, answer;
    int calls = 0;
    auto track = [&](const string& asked) {
        calls++;
        if (asked != stop || answer == "x") throw TrackDown();
        return stoi(answer);
    };

    Board board(track, timetable, fresh, stale, pause);
    for (int i = 2; i < q; i++) {
        int now;
        cin >> now >> stop >> answer;
        calls = 0;
        auto [number, mark] = board.minutes(now, stop);
        cout << stop << " " << number << " " << mark << " " << calls << "\n";
    }
}
