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

class Names {
    string separator;
    size_t longest;
    set<string> given;

public:
    Names(string separator, size_t longest) : separator(move(separator)), longest(longest) {}
    string give(const string& base) {
        string name = base.substr(0, longest);
        for (int number = 2; given.count(name); number++) {
            string ending = separator + to_string(number);
            name = base.substr(0, longest - ending.size()) + ending;
        }
        given.insert(name);
        return name;
    }
};

class BaseStore : public Store {
    string called;
    int sum = 0;

protected:
    virtual bool fits(int size) const = 0;

public:
    explicit BaseStore(string called) : called(move(called)) {}
    string name() const override { return called; }
    int used() const override { return sum; }
    bool keep(int size) override {
        if (!fits(size)) return false;
        sum += size;
        return true;
    }
};

class LimitPerFile : public BaseStore {
    bool fits(int size) const override { return size <= 100; }

public:
    using BaseStore::BaseStore;
};

class LimitInAll : public BaseStore {
    bool fits(int size) const override { return used() + size <= 300; }

public:
    using BaseStore::BaseStore;
};

class OldestFirst : public Queue {
    string called;
    deque<string> texts;

public:
    explicit OldestFirst(string called) : called(move(called)) {}
    string name() const override { return called; }
    void push(const string& text) override { texts.push_back(text); }
    string pop() override {
        if (texts.empty()) return "";
        string text = texts.front();
        texts.pop_front();
        return text;
    }
};

class NewestFirst : public Queue {
    string called;
    vector<string> texts;

public:
    explicit NewestFirst(string called) : called(move(called)) {}
    string name() const override { return called; }
    void push(const string& text) override { texts.push_back(text); }
    string pop() override {
        if (texts.empty()) return "";
        string text = texts.back();
        texts.pop_back();
        return text;
    }
};

class NimbusMail : public Mail {
    string called;

public:
    explicit NimbusMail(string called) : called(move(called)) {}
    string name() const override { return called; }
    string send(const string& to) override { return called + ">" + to; }
};

class StratusMail : public Mail {
    string called;

public:
    explicit StratusMail(string called) : called(move(called)) {}
    string name() const override { return called; }
    string send(const string& to) override { return to + "@" + called; }
};

class NimbusCloud : public Cloud {
    string app;
    Names names{"-", 16};

    string name(const string& purpose) {
        string base = app + "-" + purpose;
        replace(base.begin(), base.end(), '_', '-');
        return names.give(base);
    }

public:
    explicit NimbusCloud(const string& app) : app(app) {}
    unique_ptr<Store> makeStore(const string& purpose) override { return make_unique<LimitPerFile>(name(purpose)); }
    unique_ptr<Queue> makeQueue(const string& purpose) override { return make_unique<OldestFirst>(name(purpose)); }
    unique_ptr<Mail> makeMail(const string& purpose) override { return make_unique<NimbusMail>(name(purpose)); }
};

class StratusCloud : public Cloud {
    string app;
    Names names{"_", 14};

    string name(const string& purpose) {
        string base = purpose + "_" + app;
        replace(base.begin(), base.end(), '-', '_');
        return names.give(base);
    }

public:
    explicit StratusCloud(const string& app) : app(app) {}
    unique_ptr<Store> makeStore(const string& purpose) override { return make_unique<LimitInAll>(name(purpose)); }
    unique_ptr<Queue> makeQueue(const string& purpose) override { return make_unique<NewestFirst>(name(purpose)); }
    unique_ptr<Mail> makeMail(const string& purpose) override { return make_unique<StratusMail>(name(purpose)); }
};

class OrderApp {
    unique_ptr<Store> store;
    unique_ptr<Queue> queue;
    unique_ptr<Mail> mail;

public:
    OrderApp(Cloud& cloud, const string& area) {
        store = cloud.makeStore(area + "-files");
        queue = cloud.makeQueue(area + "-jobs");
        mail = cloud.makeMail(area + "-mail");
    }
    string place(const string& buyer, int size) {
        if (!store->keep(size)) return "refused";
        queue->push(buyer);
        return "ok";
    }
    string work() {
        string buyer = queue->pop();
        return buyer.empty() ? "idle" : mail->send(buyer);
    }
    vector<string> names() const { return {store->name(), queue->name(), mail->name()}; }
    int used() const { return store->used(); }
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
