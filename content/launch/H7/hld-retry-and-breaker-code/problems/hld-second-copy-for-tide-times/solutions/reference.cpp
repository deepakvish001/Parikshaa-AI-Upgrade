#include <bits/stdc++.h>
using namespace std;

// What you act through.
struct Port {
    virtual void send(const string& name, int copy) = 0;
    virtual void cancel(const string& name, int copy) = 0;
    // Tells the boat the height, or nullopt when there is none.
    virtual void finish(const string& name, optional<int> height) = 0;
};

class Hedger {
    // How many copies of an open question were sent, and how many of them failed.
    struct Question {
        int sent = 1, failed = 0;
    };

    Port& port;
    unordered_map<string, Question> open;

    void sendSecond(const string& name, Question& question) {
        if (question.sent == 2) return;
        question.sent = 2;
        port.send(name, 2);
    }

public:
    Hedger(Port& port) : port(port) {}

    void ask(const string& name) {
        open[name] = Question{};
        port.send(name, 1);
    }

    void ring(const string& name) {
        auto it = open.find(name);
        if (it != open.end()) sendSecond(name, it->second);
    }

    void answer(const string& name, int copy, optional<int> height) {
        auto it = open.find(name);
        if (it == open.end()) return;
        Question& question = it->second;
        if (!height) {
            question.failed++;
            sendSecond(name, question);
            if (question.failed < 2) return;
        } else if (question.sent == 2 && question.failed == 0) {
            port.cancel(name, 3 - copy);
        }
        open.erase(it);
        port.finish(name, height);
    }
};

// ---- The program around your class. ----
struct Row {
    string name;
    int time;
    int ms[3];        // by the copy's number
    string reply[3];  // by the copy's number
};

// The network and the clock.
class Network : public Port {
    using Event = tuple<int, int, int>;  // time, line, kind; kind 0 asks, 1 and 2 answer, 3 rings
    const vector<Row>& rows;
    unordered_map<string, int> lines;
    priority_queue<Event, vector<Event>, greater<Event>> events;
    map<pair<int, int>, int> stopped;  // line and copy -> when it was cancelled
    int time = 0;

public:
    Network(int delay, const vector<Row>& rows) : rows(rows) {
        for (int i = 0; i < (int)rows.size(); i++) {
            lines[rows[i].name] = i;
            events.push({rows[i].time, i, 0});
            events.push({rows[i].time + delay, i, 3});
        }
    }

    void send(const string& name, int copy) override {
        cout << time << " " << name << " send " << copy << "\n";
        int i = lines.at(name);
        events.push({time + rows[i].ms[copy], i, copy});
    }

    void cancel(const string& name, int copy) override {
        cout << time << " " << name << " cancel " << copy << "\n";
        stopped[{lines.at(name), copy}] = time;
    }

    void finish(const string& name, optional<int> height) override {
        cout << time << " " << name;
        if (height) cout << " done " << *height << "\n";
        else cout << " failed\n";
    }

    void run(Hedger& hedger) {
        while (!events.empty()) {
            auto [now, i, kind] = events.top();
            events.pop();
            time = now;
            const Row& row = rows[i];
            if (kind == 0) {
                hedger.ask(row.name);
            } else if (kind == 3) {
                hedger.ring(row.name);
            } else {
                auto cancelled = stopped.find({i, kind});
                if (cancelled != stopped.end() && time > cancelled->second) continue;
                const string& reply = row.reply[kind];
                hedger.answer(row.name, kind, reply == "bad" ? nullopt : optional<int>(stoi(reply)));
            }
        }
    }
};

int main() {
    int q, delay;
    cin >> q >> delay;
    vector<Row> rows(q - 1);
    for (Row& row : rows) cin >> row.name >> row.time >> row.ms[1] >> row.reply[1] >> row.ms[2] >> row.reply[2];
    Network network(delay, rows);
    Hedger hedger(network);
    network.run(hedger);
}
