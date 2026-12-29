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
    Board& board;
    string lamp;
    int level;
    vector<int> old;

public:
    SetLevel(Board& board, string lamp, int level) : board(board), lamp(move(lamp)), level(level) {}
    void run() override {
        old.push_back(board.get(lamp));
        board.set(lamp, level);
    }
    void undo() override {
        if (old.empty()) return;
        board.set(lamp, old.back());
        old.pop_back();
    }
};

class Macro : public Command {
    vector<shared_ptr<Command>> commands;
    vector<vector<shared_ptr<Command>>> runs;

public:
    void add(shared_ptr<Command> command) { commands.push_back(move(command)); }
    void run() override {
        auto ran = commands;
        for (auto& command : ran) command->run();
        runs.push_back(move(ran));
    }
    void undo() override {
        if (runs.empty()) return;
        auto ran = move(runs.back());
        runs.pop_back();
        for (auto it = ran.rbegin(); it != ran.rend(); ++it) (*it)->undo();
    }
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
