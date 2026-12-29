#include <bits/stdc++.h>
using namespace std;

enum class State { DRAFT, SUBMITTED, CORRECTED, LOCKED };
enum class Result { OK, WRONG_STATE, WRONG_PERSON, NO_CENTRE };

struct Move {
    string who;
    State before, after;
};

class ExamForm {
public:
    explicit ExamForm(string student) {} // TODO
    Result setCentre(const string& who, const string& centre) { return Result::WRONG_STATE; }
    Result submit(const string& who) { return Result::WRONG_STATE; }
    Result correct(const string& who, const string& centre) { return Result::WRONG_STATE; }
    Result lock(const string& who) { return Result::WRONG_STATE; }
    Result unlock(const string& who) { return Result::WRONG_STATE; }
    State state() const { return State::DRAFT; }
    string centre() const { return ""; }
    vector<Move> history() const { return {}; }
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
