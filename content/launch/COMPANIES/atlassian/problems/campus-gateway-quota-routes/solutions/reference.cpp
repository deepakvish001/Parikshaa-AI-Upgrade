#include <bits/stdc++.h>
using namespace std;

struct Route {
    string service;
    long long limit = 0;
    bool alive = false;
    deque<long long> times;
};

struct Node {
    map<string, int> kids;
    Route route, tail;
};
class Router {
public:
    explicit Router(long long w) {
        width = w;
        nodes.emplace_back();
    }

    string add(const string& pattern, const string& service, long long limit) {
        Route& route = find(pattern);
        bool had = route.alive;
        route = Route{service, limit, true, {}};
        return had ? "REPLACED" : "ADDED";
    }

    string remove(const string& pattern) {
        Route& route = find(pattern);
        if (!route.alive) return "ERR not_found";
        route = Route{};
        return "DELETED";
    }

    string call(long long t, const string& path) {
        vector<string> words = split(path);
        matched = false;
        string got = walk(0, 0, words, t);
        string answer = !got.empty() ? got : (matched ? "ERR limit" : "ERR no_route");
        return answer;  // viz: call
    }
private:
    long long width = 0;
    bool matched = false;
    deque<Node> nodes;

    static vector<string> split(const string& path) {
        vector<string> words;
        string word;
        for (size_t i = 1; i <= path.size(); i++) {
            if (i == path.size() || path[i] == '/') {
                words.push_back(word);
                word.clear();
            } else {
                word += path[i];
            }
        }
        return words;
    }

    Route& find(const string& pattern) {
        vector<string> words = split(pattern);
        bool rest = words.back() == "**";
        if (rest) words.pop_back();
        int node = 0;
        for (const string& word : words) {
            auto it = nodes[node].kids.find(word);
            if (it != nodes[node].kids.end()) {
                node = it->second;
                continue;
            }
            int made = nodes.size();
            nodes.emplace_back();
            nodes[node].kids[word] = made;
            node = made;
        }
        return rest ? nodes[node].tail : nodes[node].route;
    }

    string take(Route& route, long long t) {
        if (!route.alive) return "";
        matched = true;
        while (!route.times.empty() && route.times.front() <= t - width) route.times.pop_front();
        if ((long long)route.times.size() >= route.limit) return "";
        route.times.push_back(t);
        return route.service;
    }

    string walk(int node, size_t i, const vector<string>& words, long long t) {
        if (i == words.size()) return take(nodes[node].route, t);
        const string keys[2] = {words[i], "*"};
        for (const string& key : keys) {
            auto it = nodes[node].kids.find(key);
            if (it == nodes[node].kids.end()) continue;
            string got = walk(it->second, i + 1, words, t);
            if (!got.empty()) return got;
        }
        return take(nodes[node].tail, t);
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
