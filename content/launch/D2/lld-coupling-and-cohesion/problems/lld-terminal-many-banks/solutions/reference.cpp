#include <bits/stdc++.h>
using namespace std;

struct NorthLine {
    virtual ~NorthLine() = default;
    virtual int swipe(const string& card, long long paise) = 0;
};

struct SouthLine {
    virtual ~SouthLine() = default;
    virtual string transfer(long long rupees, const string& card) = 0;
};

struct Gateway {
    virtual ~Gateway() = default;
    virtual string charge(const string& card, long long rupees) = 0;
};

class NorthGateway : public Gateway {
    NorthLine& line;

public:
    explicit NorthGateway(NorthLine& line) : line(line) {}
    string charge(const string& card, long long rupees) override {
        int code = line.swipe(card, rupees * 100);
        if (code == 0) return "paid";
        return code == 91 || code == 96 ? "busy" : "declined";
    }
};

class SouthGateway : public Gateway {
    SouthLine& line;

public:
    explicit SouthGateway(SouthLine& line) : line(line) {}
    string charge(const string& card, long long rupees) override {
        string word = line.transfer(rupees, card);
        if (word == "done") return "paid";
        return word == "wait" ? "busy" : "declined";
    }
};

class Terminal {
    shared_ptr<Gateway> gateway;
    int tries;
    long long sum = 0;

public:
    Terminal(shared_ptr<Gateway> gateway, int tries) : gateway(move(gateway)), tries(tries) {}
    string pay(const string& card, long long rupees) {
        string answer = "busy";
        for (int i = 0; i < tries && answer == "busy"; i++) answer = gateway->charge(card, rupees);
        if (answer == "paid") sum += rupees;
        return answer;
    }
    void use(shared_ptr<Gateway> other) { gateway = move(other); }
    long long takings() const { return sum; }
};

// ---- The program around your classes. ----
string takeFirst(deque<string>& answers, const string& otherwise) {
    if (answers.empty()) return otherwise;
    string first = answers.front();
    answers.pop_front();
    return first;
}

struct FakeNorth : NorthLine {
    deque<string> answers;
    int swipe(const string& card, long long paise) override {
        cout << "north " << card << " " << paise << "\n";
        return stoi(takeFirst(answers, "0"));
    }
};

struct FakeSouth : SouthLine {
    deque<string> answers;
    string transfer(long long rupees, const string& card) override {
        cout << "south " << rupees << " " << card << "\n";
        return takeFirst(answers, "done");
    }
};

struct SlipGateway : Gateway {
    int busy = 0;
    string charge(const string& card, long long rupees) override {
        cout << "slip " << card << " " << rupees << "\n";
        if (busy > 0) {
            busy--;
            return "busy";
        }
        return rupees <= 500 ? "paid" : "declined";
    }
};

int main() {
    FakeNorth north;
    FakeSouth south;
    auto slip = make_shared<SlipGateway>();
    map<string, shared_ptr<Gateway>> gateways;
    gateways["north"] = make_shared<NorthGateway>(north);
    gateways["south"] = make_shared<SouthGateway>(south);
    gateways["slip"] = slip;
    map<string, shared_ptr<Terminal>> terminals;
    string row, kind, name, word;
    getline(cin, row);
    for (int q = stoi(row); q > 0; q--) {
        getline(cin, row);
        istringstream in(row);
        in >> kind;
        long long number;
        if (kind == "north") { while (in >> word) north.answers.push_back(word); }
        else if (kind == "south") { while (in >> word) south.answers.push_back(word); }
        else if (kind == "slip") { in >> number; slip->busy += number; }
        else {
            in >> name;
            if (kind == "open") { in >> word >> number; terminals[name] = make_shared<Terminal>(gateways[word], number); }
            else if (kind == "use") { in >> word; terminals[name]->use(gateways[word]); }
            else if (kind == "pay") { in >> word >> number; cout << terminals[name]->pay(word, number) << "\n"; }
            else cout << terminals[name]->takings() << "\n";
        }
    }
}
