#include <bits/stdc++.h>
using namespace std;

struct Step {
    virtual ~Step() = default;
    virtual string name() const = 0;
    virtual bool act() = 0;
    virtual bool undo() = 0;
};

class Patient : public Step {
public:
    Patient(shared_ptr<Step> step, int tries) {} // TODO
    string name() const override { return ""; }
    bool act() override { return false; }
    bool undo() override { return false; }
};

class Saga {
public:
    bool add(shared_ptr<Step> step) { return false; }
    string run() { return ""; }
    bool cancel() { return false; }
    int retry() { return 0; }
    string state() const { return ""; }
    string failedAt() const { return ""; }
    vector<string> stuck() const { return {}; }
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
