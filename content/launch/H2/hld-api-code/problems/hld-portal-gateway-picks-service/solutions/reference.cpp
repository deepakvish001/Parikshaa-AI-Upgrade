#include <bits/stdc++.h>
using namespace std;

struct Route {
    string prefix;
    vector<string> methods;
    string service;
};

class Gateway {
    // The parts of a prefix -> its methods in alphabetical order, each with its service.
    map<vector<string>, map<string, string>> table;

    static vector<string> parts(const string& path) {
        istringstream rest(path.substr(0, path.find('?')));
        vector<string> parts;
        for (string part; getline(rest, part, '/');)
            if (!part.empty()) parts.push_back(part);
        return parts;
    }

public:
    Gateway(const vector<Route>& routes) {
        for (const Route& route : routes)
            for (const string& method : route.methods) table[parts(route.prefix)][method] = route.service;
    }

    string answer(const string& method, const string& path) {
        vector<string> left = parts(path);
        while (!table.count(left)) {
            if (left.empty()) return "404";
            left.pop_back();
        }
        // The longest prefix is found: it alone decides about the method.
        const map<string, string>& here = table[left];
        if (here.count(method)) return "to " + here.at(method);
        string out = "405";
        for (auto& [listed, service] : here) out += " " + listed;
        return out;
    }
};

// ---- The program around your class. ----
int main() {
    int q;
    cin >> q;
    vector<Route> routes;
    vector<pair<string, string>> asks;
    while (q-- > 0) {
        string word, a, b, service;
        cin >> word >> a >> b;
        if (word == "ask") {
            asks.push_back({a, b});
            continue;
        }
        cin >> service;
        Route route{a, {}, service};
        istringstream methods(b);
        for (string method; getline(methods, method, ',');) route.methods.push_back(method);
        routes.push_back(route);
    }
    Gateway gateway(routes);
    for (auto& [method, path] : asks) cout << gateway.answer(method, path) << "\n";
}
