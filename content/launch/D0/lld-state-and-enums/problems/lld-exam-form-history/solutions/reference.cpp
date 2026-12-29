#include <bits/stdc++.h>
using namespace std;

enum class State { DRAFT, SUBMITTED, CORRECTED, LOCKED };
enum class Result { OK, WRONG_STATE, WRONG_PERSON, NO_CENTRE };

struct Move {
    string who;
    State before, after;
};

class ExamForm {
    string student, town;
    State now = State::DRAFT;
    vector<Move> moves;

    Result go(const string& who, State after) {
        moves.push_back({who, now, after});
        now = after;
        return Result::OK;
    }

public:
    explicit ExamForm(string student) : student(move(student)) {}
    Result setCentre(const string& who, const string& centre) {
        if (now != State::DRAFT) return Result::WRONG_STATE;
        if (who != student) return Result::WRONG_PERSON;
        town = centre;
        return Result::OK;
    }
    Result submit(const string& who) {
        if (now != State::DRAFT) return Result::WRONG_STATE;
        if (who != student) return Result::WRONG_PERSON;
        if (town.empty()) return Result::NO_CENTRE;
        return go(who, State::SUBMITTED);
    }
    Result correct(const string& who, const string& centre) {
        if (now != State::SUBMITTED) return Result::WRONG_STATE;
        if (who != student) return Result::WRONG_PERSON;
        town = centre;
        return go(who, State::CORRECTED);
    }
    Result lock(const string& who) {
        if (now != State::SUBMITTED && now != State::CORRECTED) return Result::WRONG_STATE;
        if (who == student) return Result::WRONG_PERSON;
        return go(who, State::LOCKED);
    }
    Result unlock(const string& who) {
        if (now != State::LOCKED) return Result::WRONG_STATE;
        if (who != moves.back().who) return Result::WRONG_PERSON;
        return go(who, moves.back().before);
    }
    State state() const { return now; }
    string centre() const { return town; }
    vector<Move> history() const { return moves; }
};

// ---- The program around your class. ----
int main() {
    const vector<string> states = {"DRAFT", "SUBMITTED", "CORRECTED", "LOCKED"};
    const vector<string> results = {"OK", "WRONG_STATE", "WRONG_PERSON", "NO_CENTRE"};
    auto nameOf = [&](State s) { return states[static_cast<int>(s)]; };
    map<string, shared_ptr<ExamForm>> forms;
    int q;
    cin >> q;
    while (q--) {
        string command, id, who, town;
        cin >> command >> id;
        if (command != "state" && command != "history") cin >> who;
        if (command == "centre" || command == "correct") cin >> town;
        if (command == "form") {
            forms[id] = make_shared<ExamForm>(who);
            continue;
        }
        ExamForm& form = *forms[id];
        if (command == "state") {
            cout << nameOf(form.state()) << " " << (form.centre().empty() ? "-" : form.centre()) << "\n";
        } else if (command == "history") {
            auto&& got = form.history();
            string text;
            for (const Move& m : got) text += (text.empty() ? "" : " ") + m.who + ":" + nameOf(m.before) + ">" + nameOf(m.after);
            cout << (text.empty() ? "-" : text) << "\n";
            got.clear();
        } else {
            Result r = command == "centre"    ? form.setCentre(who, town)
                       : command == "correct" ? form.correct(who, town)
                       : command == "submit"  ? form.submit(who)
                       : command == "lock"    ? form.lock(who)
                                              : form.unlock(who);
            cout << results[static_cast<int>(r)] << "\n";
        }
    }
}
