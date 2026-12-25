#include <climits>
#include <iostream>
#include <optional>
#include <queue>
#include <string>
#include <tuple>
using namespace std;

using Done = tuple<long long, int, long long>;
enum class State { Idle, Busy };

// Write the class Doctor here.
class Doctor {
public:
    void arrive(long long t, int id, int urgency, int minutes) {}
    optional<Done> advance(long long upto) { return nullopt; }
    int waiting() const { return 0; }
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
