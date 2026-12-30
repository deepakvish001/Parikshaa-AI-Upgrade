#include <bits/stdc++.h>
using namespace std;

struct Route {
    string prefix;
    vector<string> methods;
    string service;
};

class Gateway {
public:
    Gateway(const vector<Route>& routes) {
        // TODO: keep the routes in a shape that is quick to ask
    }

    string answer(const string& method, const string& path) {
        return "404";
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
