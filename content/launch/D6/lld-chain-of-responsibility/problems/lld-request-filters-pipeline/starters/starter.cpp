#include <bits/stdc++.h>
using namespace std;

struct Request {
    string user, path;
};

struct Handler {
    virtual ~Handler() = default;
    virtual string handle(Request& request) = 0;
};

struct Filter {
    virtual ~Filter() = default;
    virtual string apply(Request& request, Handler& next) = 0;
};

class Pipeline : public Handler {
public:
    explicit Pipeline(shared_ptr<Handler> end) {} // TODO
    void use(shared_ptr<Filter> filter) {}
    string handle(Request& request) override { return ""; }
};

class Guard : public Filter {
public:
    explicit Guard(string start) {}
    string apply(Request& request, Handler& next) override { return ""; }
};

class Rename : public Filter {
public:
    Rename(string from, string to) {}
    string apply(Request& request, Handler& next) override { return ""; }
};

class Memory : public Filter {
public:
    string apply(Request& request, Handler& next) override { return ""; }
};

// ---- The program around your classes. ----
class Desk : public Handler {
    int k, calls = 0;

public:
    explicit Desk(int k) : k(k) {}
    string handle(Request& request) override {
        calls++;
        if (k > 0 && calls % k == 0) return "503 " + to_string(calls);
        return "200 " + request.user + " " + request.path + " " + to_string(calls);
    }
};

class Retry : public Filter {
public:
    string apply(Request& request, Handler& next) override {
        string answer = next.handle(request);
        return answer.rfind("503", 0) == 0 ? next.handle(request) : answer;
    }
};

int main() {
    int q, k;
    cin >> q;
    map<string, shared_ptr<Pipeline>> pipes;
    map<string, shared_ptr<Filter>> filters;
    Request request;
    while (q--) {
        string word, a, b, c;
        cin >> word;
        if (word == "path") { cout << request.path << "\n"; continue; }
        cin >> a;
        if (word == "pipe") { cin >> k; pipes[a] = make_shared<Pipeline>(make_shared<Desk>(k)); }
        else if (word == "over") { cin >> b; pipes[a] = make_shared<Pipeline>(pipes[b]); }
        else if (word == "guard") { cin >> b; filters[a] = make_shared<Guard>(b); }
        else if (word == "rename") { cin >> b >> c; filters[a] = make_shared<Rename>(b, c); }
        else if (word == "memory") filters[a] = make_shared<Memory>();
        else if (word == "retry") filters[a] = make_shared<Retry>();
        else if (word == "use") { cin >> b; pipes[a]->use(filters[b]); }
        else if (word == "ask") { cin >> b; request = Request{a, b}; }
        else cout << pipes[a]->handle(request) << "\n";
    }
}
