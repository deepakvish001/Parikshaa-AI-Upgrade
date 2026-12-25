#include <bits/stdc++.h>
using namespace std;

class Router {
public:
    explicit Router(long long w) {
        (void)w;
    }

    string add(const string& pattern, const string& service, long long limit) {
        // TODO: your code here
        return "ADDED";
    }

    string remove(const string& pattern) {
        // TODO: your code here
        return "ERR not_found";
    }

    string call(long long t, const string& path) {
        // TODO: your code here
        return "ERR no_route";
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    long long w;
    int q;
    cin >> w >> q;
    Router router(w);
    for (int i = 0; i < q; i++) {
        string command;
        cin >> command;
        if (command == "ADD") {
            string pattern, service;
            long long limit;
            cin >> pattern >> service >> limit;
            cout << router.add(pattern, service, limit) << '\n';
        } else if (command == "DEL") {
            string pattern;
            cin >> pattern;
            cout << router.remove(pattern) << '\n';
        } else {
            long long t;
            string path;
            cin >> t >> path;
            cout << router.call(t, path) << '\n';
        }
    }
    return 0;
}
