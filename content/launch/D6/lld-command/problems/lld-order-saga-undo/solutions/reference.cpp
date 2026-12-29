#include <bits/stdc++.h>
using namespace std;

struct Step {
    virtual ~Step() = default;
    virtual string name() const = 0;
    virtual bool act() = 0;
    virtual bool undo() = 0;
};

class Patient : public Step {
    shared_ptr<Step> step;
    int tries;

public:
    Patient(shared_ptr<Step> step, int tries) : step(move(step)), tries(tries) {}
    string name() const override { return step->name(); }
    bool act() override {
        for (int i = 0; i < tries; i++) if (step->act()) return true;
        return false;
    }
    bool undo() override {
        for (int i = 0; i < tries; i++) if (step->undo()) return true;
        return false;
    }
};

class Saga {
    vector<shared_ptr<Step>> steps, left;
    string now = "new", failedName;

    void takeBack(const vector<shared_ptr<Step>>& done) {
        vector<shared_ptr<Step>> failed;
        for (const auto& step : done) if (!step->undo()) failed.push_back(step);
        left = move(failed);
        now = left.empty() ? "undone" : "stuck";
    }

public:
    bool add(shared_ptr<Step> step) {
        if (now != "new") return false;
        steps.push_back(move(step));
        return true;
    }
    string run() {
        if (now != "new") return now;
        vector<shared_ptr<Step>> done;
        for (const auto& step : steps) {
            if (!step->act()) {
                failedName = step->name();
                reverse(done.begin(), done.end());
                takeBack(done);
                return now;
            }
            done.push_back(step);
        }
        return now = "done";
    }
    bool cancel() {
        if (now != "done") return false;
        takeBack({steps.rbegin(), steps.rend()});
        return true;
    }
    int retry() {
        if (now == "stuck") takeBack(left);
        return left.size();
    }
    string state() const { return now; }
    string failedAt() const { return failedName; }
    vector<string> stuck() const {
        vector<string> names;
        for (const auto& step : left) names.push_back(step->name());
        return names;
    }
};

// ---- The program around your classes. ----
vector<string> diary;

struct Errand : Step {
    string word;
    int a, u;
    Errand(string word, int a, int u) : word(move(word)), a(a), u(u) {}
    string name() const override { return word; }
    bool act() override {
        diary.push_back((--a >= 0 ? "!" : "+") + word);
        return a < 0;
    }
    bool undo() override {
        diary.push_back((--u >= 0 ? "?" : "-") + word);
        return u < 0;
    }
};

void show(const vector<string>& words) {
    if (words.empty()) cout << "-";
    for (size_t i = 0; i < words.size(); i++) cout << (i ? " " : "") << words[i];
    cout << "\n";
}

int main() {
    int q;
    cin >> q;
    map<string, Saga> orders{{"o1", Saga()}, {"o2", Saga()}, {"o3", Saga()}};
    while (q--) {
        string name, o, word;
        cin >> name;
        if (name == "diary") {
            show(diary);
            diary.clear();
            continue;
        }
        cin >> o;
        Saga& saga = orders[o];
        if (name == "new") saga = Saga();
        else if (name == "step" || name == "patient") {
            int a, u, tries;
            cin >> word >> a >> u;
            shared_ptr<Step> step = make_shared<Errand>(word, a, u);
            if (name == "patient") {
                cin >> tries;
                step = make_shared<Patient>(step, tries);
            }
            cout << (saga.add(step) ? "ok" : "late") << "\n";
        } else if (name == "run") cout << saga.run() << "\n";
        else if (name == "cancel") cout << (saga.cancel() ? "yes" : "no") << "\n";
        else if (name == "retry") cout << saga.retry() << "\n";
        else if (name == "state") cout << saga.state() << "\n";
        else if (name == "failed") cout << (saga.failedAt().empty() ? "-" : saga.failedAt()) << "\n";
        else show(saga.stuck());
    }
}
