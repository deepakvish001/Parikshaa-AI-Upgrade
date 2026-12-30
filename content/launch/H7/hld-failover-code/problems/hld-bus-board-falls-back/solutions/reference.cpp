#include <bits/stdc++.h>
using namespace std;

// The tracking service did not answer.
struct TrackDown : exception {};

class Board {
    struct Copy {
        int minutes, taken;
    };

    function<int(const string&)> track;
    map<string, int> timetable;
    int fresh, stale, pause;
    map<string, Copy> copies;
    optional<int> failed;  // the second of the last failed call, for all stops

public:
    Board(function<int(const string&)> track, const map<string, int>& timetable, int fresh, int stale, int pause)
        : track(track), timetable(timetable), fresh(fresh), stale(stale), pause(pause) {}

    pair<int, string> minutes(int now, const string& stop) {
        auto copy = copies.find(stop);
        int age = copy == copies.end() ? INT_MAX : now - copy->second.taken;
        if (age <= fresh) return {copy->second.minutes, "fresh"};
        if (!failed || now - *failed >= pause) {
            try {
                int answer = track(stop);
                copies[stop] = {answer, now};
                return {answer, "fresh"};
            } catch (const TrackDown&) {
                failed = now;
            }
        }
        if (age <= stale) return {copy->second.minutes, "stale"};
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
