#include <bits/stdc++.h>
using namespace std;

struct Answers {
    virtual ~Answers() = default;
    virtual string ask(const string& user, const string& question) = 0;
};

struct Clock {
    virtual ~Clock() = default;
    virtual int today() const = 0;
};

class LimitedAnswers : public Answers {
    shared_ptr<Answers> real;
    shared_ptr<Clock> clock;
    int limit, day;
    map<string, int> counted, stopped;

    void startNewDay() {
        if (clock->today() == day) return;
        day = clock->today();
        counted.clear();
    }

public:
    LimitedAnswers(shared_ptr<Answers> real, shared_ptr<Clock> clock, int limit)
        : real(move(real)), clock(clock), limit(limit), day(clock->today()) {}
    string ask(const string& user, const string& question) override {
        if (used(user) >= limit) {
            stopped[user]++;
            return "limit";
        }
        string reply = real->ask(user, question);
        if (reply != "busy") counted[user]++;
        return reply;
    }
    int used(const string& user) {
        startNewDay();
        return counted.count(user) ? counted[user] : 0;
    }
    int refused(const string& user) { return stopped.count(user) ? stopped[user] : 0; }
    vector<string> topUsers(int k) {
        startNewDay();
        vector<string> users;
        for (const auto& entry : counted) users.push_back(entry.first);
        stable_sort(users.begin(), users.end(),
                    [&](const string& a, const string& b) { return counted[a] > counted[b]; });
        if ((int)users.size() > k) users.resize(k);
        return users;
    }
};

// ---- The program around your classes. ----
struct Days : Clock {
    int day = 1;
    int today() const override { return day; }
};

struct DoubtService : Answers {
    bool busy = false;
    int reached = 0;
    string ask(const string& user, const string& question) override {
        reached++;
        return busy ? "busy" : user + "/" + question;
    }
};

int main() {
    int q;
    cin >> q;
    auto days = make_shared<Days>();
    auto service = make_shared<DoubtService>();
    map<string, shared_ptr<LimitedAnswers>> made;
    while (q--) {
        string cmd, a, b, c;
        int n;
        cin >> cmd;
        if (cmd == "limiter") { cin >> a >> n; made[a] = make_shared<LimitedAnswers>(service, days, n); }
        else if (cmd == "over") {
            cin >> a >> n >> b;
            shared_ptr<Answers> inner = made[b];
            made[a] = make_shared<LimitedAnswers>(inner, days, n);
        }
        else if (cmd == "ask") { cin >> a >> b >> c; cout << made[a]->ask(b, c) << "\n"; }
        else if (cmd == "used") { cin >> a >> b; cout << made[a]->used(b) << "\n"; }
        else if (cmd == "refused") { cin >> a >> b; cout << made[a]->refused(b) << "\n"; }
        else if (cmd == "top") {
            cin >> a >> n;
            vector<string> top = made[a]->topUsers(n);
            if (top.empty()) cout << "-";
            for (size_t k = 0; k < top.size(); k++) cout << (k ? " " : "") << top[k];
            cout << "\n";
        }
        else if (cmd == "day") { cin >> n; days->day += n; }
        else if (cmd == "busy") { cin >> a; service->busy = a == "on"; }
        else cout << service->reached << "\n";
    }
}
