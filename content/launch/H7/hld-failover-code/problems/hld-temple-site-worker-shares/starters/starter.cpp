#include <bits/stdc++.h>
using namespace std;

struct Service {
    int keep, most, line;
};

class Workers {
public:
    Workers(int total, const map<string, Service>& services) {
        // TODO: the settings, who runs and who waits
    }

    string arrive(const string& page, const string& service) {
        return "run";
    }

    optional<string> finish(const string& page) {
        return nullopt;
    }

    void leave(const string& page) {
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
