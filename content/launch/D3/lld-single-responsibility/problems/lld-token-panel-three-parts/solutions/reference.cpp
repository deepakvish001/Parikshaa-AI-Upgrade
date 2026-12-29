#include <bits/stdc++.h>
using namespace std;

struct Line {
    virtual ~Line() = default;
    virtual void join(int token, const string& kind) = 0;
    virtual int next() = 0;
};

struct Board {
    virtual ~Board() = default;
    virtual void show(int counter, int token) = 0;
    virtual string text() const = 0;
};

struct Tally {
    virtual ~Tally() = default;
    virtual void add(int counter) = 0;
    virtual int count(int counter) const = 0;
};

class ArrivalLine : public Line {
    deque<int> waiting;

public:
    void join(int token, const string&) override { waiting.push_back(token); }
    int next() override {
        if (waiting.empty()) return 0;
        int token = waiting.front();
        waiting.pop_front();
        return token;
    }
};

class LastCallsBoard : public Board {
    size_t size;
    vector<pair<int, int>> calls;

public:
    explicit LastCallsBoard(int size) : size(size) {}
    void show(int counter, int token) override {
        for (size_t i = 0; i < calls.size(); i++)
            if (calls[i].first == counter) { calls.erase(calls.begin() + i); break; }
        calls.insert(calls.begin(), {counter, token});
        if (calls.size() > size) calls.pop_back();
    }
    string text() const override {
        string s;
        for (auto& [c, t] : calls) s += (s.empty() ? "" : " ") + to_string(c) + ":" + to_string(t);
        return s.empty() ? "-" : s;
    }
};

class CounterTally : public Tally {
    map<int, int> counts;

public:
    void add(int counter) override { counts[counter]++; }
    int count(int counter) const override {
        auto it = counts.find(counter);
        return it == counts.end() ? 0 : it->second;
    }
};

class CounterPanel {
    unique_ptr<Line> line;
    unique_ptr<Board> screen;
    unique_ptr<Tally> tally;
    int last = 0;

public:
    CounterPanel(unique_ptr<Line> line, unique_ptr<Board> board, unique_ptr<Tally> tally)
        : line(move(line)), screen(move(board)), tally(move(tally)) {}
    int take(const string& kind) {
        line->join(++last, kind);
        return last;
    }
    int call(int counter) {
        int token = line->next();
        if (token != 0) {
            screen->show(counter, token);
            tally->add(counter);
        }
        return token;
    }
    string board() const { return screen->text(); }
    int served(int counter) const { return tally->count(counter); }
};

// ---- The program around your classes. ----
class SeniorLine : public Line {
    deque<int> seniors, others;

public:
    void join(int token, const string& kind) override { (kind == "senior" ? seniors : others).push_back(token); }
    int next() override {
        auto& line = seniors.empty() ? others : seniors;
        if (line.empty()) return 0;
        int token = line.front();
        line.pop_front();
        return token;
    }
};

class LoudBoard : public Board {
    int shown = 0;

public:
    void show(int counter, int token) override {
        shown++;
        cout << "loud " << counter << " " << token << "\n";
    }
    string text() const override { return "shown " + to_string(shown); }
};

int main() {
    int q, number;
    cin >> q;
    map<string, unique_ptr<CounterPanel>> panels;
    while (q--) {
        string name, who, word;
        cin >> name >> who;
        if (name == "panel") {
            cin >> word >> number;
            unique_ptr<Line> line;
            unique_ptr<Board> board;
            if (word == "senior") line = make_unique<SeniorLine>();
            else line = make_unique<ArrivalLine>();
            if (number > 0) board = make_unique<LastCallsBoard>(number);
            else board = make_unique<LoudBoard>();
            panels[who] = make_unique<CounterPanel>(move(line), move(board), make_unique<CounterTally>());
        } else if (name == "take") {
            cin >> word;
            cout << panels[who]->take(word) << "\n";
        } else if (name == "call") {
            cin >> number;
            int token = panels[who]->call(number);
            cout << token << "\n";
        } else if (name == "board") {
            cout << panels[who]->board() << "\n";
        } else {
            cin >> number;
            cout << panels[who]->served(number) << "\n";
        }
    }
}
