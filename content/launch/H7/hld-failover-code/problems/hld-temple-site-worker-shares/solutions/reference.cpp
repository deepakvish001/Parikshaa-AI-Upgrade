#include <bits/stdc++.h>
using namespace std;

struct Service {
    int keep, most, line;
};

class Workers {
    struct Waiting {
        string page, service;
    };

    int total;
    map<string, Service> services;
    map<string, int> count;       // service -> its running pages
    map<string, string> running;  // page -> service
    vector<Waiting> waiting;      // in order of arrival

    bool mayStart(const string& service) {
        if (count[service] >= services[service].most) return false;
        int claimed = 0;
        for (auto& [name, s] : services) claimed += max(count[name] + (name == service ? 1 : 0), s.keep);
        return claimed <= total;
    }

    void start(const string& page, const string& service) {
        running[page] = service;
        count[service]++;
    }

public:
    Workers(int total, const map<string, Service>& services) : total(total), services(services) {}

    string arrive(const string& page, const string& service) {
        if (mayStart(service)) {
            start(page, service);
            return "run";
        }
        int line = count_if(waiting.begin(), waiting.end(), [&](const Waiting& w) { return w.service == service; });
        if (line >= services[service].line) return "refused";
        waiting.push_back({page, service});
        return "wait";
    }

    optional<string> finish(const string& page) {
        count[running[page]]--;
        running.erase(page);
        set<string> open;
        for (auto& [name, s] : services)
            if (mayStart(name)) open.insert(name);
        auto next = find_if(waiting.begin(), waiting.end(), [&](const Waiting& w) { return open.count(w.service) > 0; });
        if (next == waiting.end()) return nullopt;
        Waiting begun = *next;
        waiting.erase(next);
        start(begun.page, begun.service);
        return begun.page;
    }

    void leave(const string& page) {
        waiting.erase(find_if(waiting.begin(), waiting.end(), [&](const Waiting& w) { return w.page == page; }));
    }
};

// ---- The program around your class. ----
int main() {
    int q, total, s;
    cin >> q >> total >> s;
    map<string, Service> services;
    for (int i = 0; i < s; i++) {
        string name;
        Service service;
        cin >> name >> service.keep >> service.most >> service.line;
        services[name] = service;
    }
    Workers workers(total, services);
    map<string, string> status;
    for (int i = 1 + s; i < q; i++) {
        string kind, page, service;
        cin >> kind >> page;
        if (kind == "new") {
            cin >> service;
            status[page] = workers.arrive(page, service);
            cout << page << " " << status[page] << "\n";
        } else if (status[page] == "wait") {
            workers.leave(page);
            cout << page << " left\n";
        } else if (status[page] == "run") {
            optional<string> next = workers.finish(page);
            if (next) status[*next] = "run";
            cout << page << " done" << (next ? " " + *next : "") << "\n";
        }
    }
}
