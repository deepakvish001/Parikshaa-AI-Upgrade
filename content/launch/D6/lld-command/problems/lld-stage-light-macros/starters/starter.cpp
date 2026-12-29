#include <bits/stdc++.h>
using namespace std;

class Board {
    map<string, int> levels;

public:
    int get(const string& lamp) const {
        auto found = levels.find(lamp);
        return found == levels.end() ? 0 : found->second;
    }

    void set(const string& lamp, int level) { levels[lamp] = level; }
};

struct Command {
    virtual ~Command() = default;
    virtual void run() = 0;
    virtual void undo() = 0;
};

class SetLevel : public Command {
public:
    SetLevel(Board& board, string lamp, int level) {} // TODO
    void run() override {}
    void undo() override {}
};

class Macro : public Command {
public:
    void add(shared_ptr<Command> command) {}
    void run() override {}
    void undo() override {}
};

// ---- The program around your classes. ----
vector<string> diary;

struct Say : Command {
    string word;
    explicit Say(string word) : word(move(word)) {}
    void run() override { diary.push_back(word); }
    void undo() override { diary.push_back("un-" + word); }
};

int main() {
    int q;
    cin >> q;
    Board board;
    map<string, shared_ptr<Macro>> macros;
    for (int i = 1; i <= 5; i++) macros["m" + to_string(i)] = make_shared<Macro>();
    while (q--) {
        string name, m, word;
        int level;
        cin >> name;
        if (name == "show") {
            cout << board.get("red") << " " << board.get("blue") << " " << board.get("gold") << " " << board.get("green") << "\n";
            continue;
        }
        if (name == "diary") {
            if (diary.empty()) cout << "-";
            for (size_t i = 0; i < diary.size(); i++) cout << (i ? " " : "") << diary[i];
            cout << "\n";
            diary.clear();
            continue;
        }
        cin >> m;
        if (name == "set") {
            cin >> word >> level;
            macros[m]->add(make_shared<SetLevel>(board, word, level));
        } else if (name == "say") {
            cin >> word;
            macros[m]->add(make_shared<Say>(word));
        } else if (name == "put") {
            cin >> word;
            macros[m]->add(macros[word]);
        } else if (name == "run") {
            macros[m]->run();
        } else {
            macros[m]->undo();
        }
    }
}
