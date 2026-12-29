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
    shared_ptr<Handler> end;
    vector<shared_ptr<Filter>> filters;

    struct Step : Handler {
        Pipeline& pipe;
        size_t place;
        Step(Pipeline& pipe, size_t place) : pipe(pipe), place(place) {}
        string handle(Request& request) override {
            if (place == pipe.filters.size()) return pipe.end->handle(request);
            Step rest(pipe, place + 1);
            return pipe.filters[place]->apply(request, rest);
        }
    };

public:
    explicit Pipeline(shared_ptr<Handler> end) : end(move(end)) {}
    void use(shared_ptr<Filter> filter) { filters.push_back(move(filter)); }
    string handle(Request& request) override { return Step(*this, 0).handle(request); }
};

class Guard : public Filter {
    string start;

public:
    explicit Guard(string start) : start(move(start)) {}
    string apply(Request& request, Handler& next) override {
        if (request.user == "guest" && request.path.rfind(start, 0) == 0) return "401";
        return next.handle(request);
    }
};

class Rename : public Filter {
    string from, to;

public:
    Rename(string from, string to) : from(move(from)), to(move(to)) {}
    string apply(Request& request, Handler& next) override {
        if (request.path != from) return next.handle(request);
        Request renamed{request.user, to};
        return next.handle(renamed);
    }
};

class Memory : public Filter {
    map<pair<string, string>, string> known;

public:
    string apply(Request& request, Handler& next) override {
        pair<string, string> key(request.user, request.path);
        auto it = known.find(key);
        if (it != known.end()) return it->second;
        string answer = next.handle(request);
        if (answer.rfind("200", 0) == 0) known[key] = answer;
        return answer;
    }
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
