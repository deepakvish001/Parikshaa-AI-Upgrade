#include <bits/stdc++.h>
using namespace std;

struct Store {
    virtual ~Store() = default;
    virtual string name() const = 0;
    virtual bool keep(int size) = 0;
    virtual int used() const = 0;
};

struct Queue {
    virtual ~Queue() = default;
    virtual string name() const = 0;
    virtual void push(const string& text) = 0;
    virtual string pop() = 0;
};

struct Mail {
    virtual ~Mail() = default;
    virtual string name() const = 0;
    virtual string send(const string& to) = 0;
};

struct Cloud {
    virtual ~Cloud() = default;
    virtual unique_ptr<Store> makeStore(const string& purpose) = 0;
    virtual unique_ptr<Queue> makeQueue(const string& purpose) = 0;
    virtual unique_ptr<Mail> makeMail(const string& purpose) = 0;
};

class NimbusCloud : public Cloud {
public:
    // TODO: also write the classes that the clouds make
    explicit NimbusCloud(const string& app) {}
    unique_ptr<Store> makeStore(const string& purpose) override { return nullptr; }
    unique_ptr<Queue> makeQueue(const string& purpose) override { return nullptr; }
    unique_ptr<Mail> makeMail(const string& purpose) override { return nullptr; }
};

class StratusCloud : public Cloud {
public:
    explicit StratusCloud(const string& app) {}
    unique_ptr<Store> makeStore(const string& purpose) override { return nullptr; }
    unique_ptr<Queue> makeQueue(const string& purpose) override { return nullptr; }
    unique_ptr<Mail> makeMail(const string& purpose) override { return nullptr; }
};

class OrderApp {
public:
    OrderApp(Cloud& cloud, const string& area) {}
    string place(const string& buyer, int size) { return ""; }
    string work() { return ""; }
    vector<string> names() const { return {}; }
    int used() const { return 0; }
};

// ---- The program around your classes. ----
struct OwnStore : Store {
    string called;
    int sum = 0;
    explicit OwnStore(string called) : called(move(called)) {}
    string name() const override { return called; }
    bool keep(int size) override { sum += size; return true; }
    int used() const override { return sum; }
};

struct OwnQueue : Queue {
    string called;
    deque<string> texts;
    explicit OwnQueue(string called) : called(move(called)) {}
    string name() const override { return called; }
    void push(const string& text) override { texts.push_back(text); }
    string pop() override {
        string text = texts.empty() ? "" : texts.front();
        if (!texts.empty()) texts.pop_front();
        return text;
    }
};

struct OwnMail : Mail {
    string called;
    explicit OwnMail(string called) : called(move(called)) {}
    string name() const override { return called; }
    string send(const string& to) override { return "mail:" + to; }
};

struct OwnCloud : Cloud {
    int made = 0;
    string next(const string& purpose) { return to_string(++made) + ":" + purpose; }
    unique_ptr<Store> makeStore(const string& purpose) override { return make_unique<OwnStore>(next(purpose)); }
    unique_ptr<Queue> makeQueue(const string& purpose) override { return make_unique<OwnQueue>(next(purpose)); }
    unique_ptr<Mail> makeMail(const string& purpose) override { return make_unique<OwnMail>(next(purpose)); }
};

int main() {
    int q;
    cin >> q;
    vector<unique_ptr<Cloud>> clouds;
    vector<unique_ptr<OrderApp>> apps;
    OrderApp* app = nullptr;
    while (q--) {
        string command, word, name;
        int a;
        cin >> command;
        if (command == "cloud") {
            cin >> word >> name;
            if (word == "nimbus") clouds.push_back(make_unique<NimbusCloud>(name));
            else if (word == "stratus") clouds.push_back(make_unique<StratusCloud>(name));
            else clouds.push_back(make_unique<OwnCloud>());
        } else if (command == "app") {
            cin >> word;
            apps.push_back(make_unique<OrderApp>(*clouds.back(), word));
            app = apps.back().get();
        } else if (command == "use") {
            cin >> a;
            app = apps[a - 1].get();
        } else if (command == "place") {
            cin >> word >> a;
            cout << app->place(word, a) << "\n";
        } else if (command == "work") cout << app->work() << "\n";
        else if (command == "names") {
            bool first = true;
            for (const string& each : app->names()) {
                cout << (first ? "" : " ") << each;
                first = false;
            }
            cout << "\n";
        } else cout << app->used() << "\n";
    }
}
