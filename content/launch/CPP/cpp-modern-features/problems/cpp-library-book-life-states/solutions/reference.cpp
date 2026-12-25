#include <iostream>
#include <string>
#include <type_traits>
#include <vector>
using namespace std;

enum class State { Shelf, Lent, Reserved, Waiting, Lost };
enum class Action { Lend, Return, Reserve, Report, Find };

bool act(State& s, Action a) {
    if (a == Action::Report) {
        if (s == State::Lost) return false;
        s = State::Lost;
        return true;
    }
    switch (s) {
        case State::Shelf:
            if (a == Action::Lend) { s = State::Lent; return true; }
            if (a == Action::Reserve) { s = State::Waiting; return true; }
            break;
        case State::Lent:
            if (a == Action::Return) { s = State::Shelf; return true; }
            if (a == Action::Reserve) { s = State::Reserved; return true; }
            break;
        case State::Reserved:
            if (a == Action::Return) { s = State::Waiting; return true; }
            break;
        case State::Waiting:
            if (a == Action::Lend) { s = State::Lent; return true; }
            break;
        case State::Lost:
            if (a == Action::Find) { s = State::Shelf; return true; }
            break;
    }
    return false;
}

static_assert(!is_convertible_v<State, int>, "State must be an enum class");
static_assert(!is_convertible_v<Action, int>, "Action must be an enum class");

int main() {
    const string stateName[] = {"Shelf", "Lent", "Reserved", "Waiting", "Lost"};
    const string actionName[] = {"Lend", "Return", "Reserve", "Report", "Find"};
    int n, q;
    cin >> n >> q;
    vector<State> books(n, State::Shelf);
    while (q--) {
        int book;
        string word;
        cin >> book >> word;
        int code = 0;
        while (actionName[code] != word) code++;
        State& s = books[book - 1];
        if (act(s, static_cast<Action>(code)))
            cout << stateName[static_cast<int>(s)] << '\n';
        else
            cout << "refused\n";
    }
    int total[5] = {};
    for (State s : books) total[static_cast<int>(s)]++;
    cout << total[0] << ' ' << total[1] << ' ' << total[2] << ' ' << total[3] << ' ' << total[4] << '\n';
    return 0;
}
