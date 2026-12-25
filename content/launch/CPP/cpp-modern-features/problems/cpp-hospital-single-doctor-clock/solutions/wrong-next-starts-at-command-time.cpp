#include <climits>
#include <iostream>
#include <optional>
#include <queue>
#include <string>
#include <tuple>
using namespace std;

using Done = tuple<long long, int, long long>;
enum class State { Idle, Busy };

class Doctor {
    // urgency, minus id (earlier arrival is larger), arrival time, minutes
    priority_queue<tuple<int, int, long long, int>> line;
    State state = State::Idle;
    Done current;

    void start(long long at, int id, long long came, int minutes) {
        current = {at + minutes, id, at - came};
        state = State::Busy;
    }

public:
    void arrive(long long t, int id, int urgency, int minutes) {
        if (state == State::Idle) start(t, id, t, minutes);
        else line.emplace(urgency, -id, t, minutes);
    }

    optional<Done> advance(long long upto) {
        if (state == State::Idle || get<0>(current) > upto) return nullopt;
        Done done = current;
        state = State::Idle;
        if (!line.empty()) {
            auto [urgency, negId, came, minutes] = line.top();
            line.pop();
            start(upto == LLONG_MAX ? get<0>(done) : upto, -negId, came, minutes);
        }
        return done;
    }

    int waiting() const { return line.size(); }
};

void drain(Doctor& doctor, long long upto) {
    while (auto done = doctor.advance(upto)) {
        auto [at, id, waited] = *done;
        cout << at << ' ' << id << ' ' << waited << '\n';
    }
}

int main() {
    int q;
    cin >> q;
    Doctor doctor;
    int id = 0;
    while (q--) {
        string c;
        long long t;
        cin >> c >> t;
        drain(doctor, t);
        if (c == "look") {
            cout << "waiting " << doctor.waiting() << '\n';
        } else {
            int urgency, minutes;
            cin >> urgency >> minutes;
            doctor.arrive(t, ++id, urgency, minutes);
        }
    }
    drain(doctor, LLONG_MAX);
    cout << "idle\n";
}
