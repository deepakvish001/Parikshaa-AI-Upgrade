#include <bits/stdc++.h>
using namespace std;

struct Response {
    string body;
    int max_age, swr;
    vector<string> vary;
    bool no_store;
};

struct Answer {
    string mark, body;
};

using Headers = map<string, string>;
using Fetch = function<Response(const string& path, const Headers& headers)>;
// response is nullopt when the refresh failed.
using Done = function<void(int now, const optional<Response>& response)>;
using Refresh = function<void(const string& path, const Headers& headers, Done done)>;

class Edge {
    struct Copy {
        int at;
        Response response;
        bool refreshing = false;
    };
    using Key = pair<string, vector<optional<string>>>;  // the path, and the value of each header that matters

    Fetch fetch;
    Refresh refresh;
    map<string, vector<string>> vary;
    map<Key, shared_ptr<Copy>> copies;

    Key keyOf(const string& path, const Headers& headers) {
        Key key{path, {}};
        for (const string& name : vary[path]) {
            auto it = headers.find(name);
            key.second.push_back(it == headers.end() ? nullopt : optional<string>(it->second));
        }
        return key;
    }

    void store(int now, const Key& key, const Response& response) {
        copies.erase(key);
        if (!response.no_store) copies[key] = make_shared<Copy>(Copy{now, response});
    }

    void land(int now, const Key& key, const shared_ptr<Copy>& copy, const optional<Response>& response) {
        auto it = copies.find(key);
        if (it == copies.end() || it->second != copy) return;
        copy->refreshing = false;
        if (response) store(now, key, *response);
    }

public:
    Edge(Fetch fetch, Refresh refresh) : fetch(fetch), refresh(refresh) {}

    Answer get(int now, const string& path, const Headers& headers) {
        Key key = keyOf(path, headers);
        if (copies.count(key)) {
            shared_ptr<Copy> copy = copies[key];
            const Response& old = copy->response;
            int age = now - copy->at;
            if (age < old.max_age) return {"hit", old.body};
            if (age < old.max_age + old.swr) {
                if (!copy->refreshing) {
                    copy->refreshing = true;
                    refresh(path, headers, [this, key, copy](int later, const optional<Response>& response) { land(later, key, copy, response); });
                }
                return {"stale", old.body};
            }
        }
        Response response = fetch(path, headers);
        // Only the first response of a path tells which headers matter.
        vary[path] = response.vary;
        store(now, keyOf(path, headers), response);
        return {"miss", response.body};
    }
};

// ---- The program around your class. ----
struct Put {
    string text;
    int max_age, swr;
    string rule, vary;
};

int main() {
    int q;
    cin >> q;
    map<string, Put> origin;
    deque<pair<Done, Response>> travelling;
    string calls;

    auto respond = [&](const string& path, const Headers& headers) {
        const Put& put = origin[path];
        Response response{put.text, put.max_age, put.swr, {}, put.rule == "no-store"};
        if (put.vary == "-") return response;
        istringstream names(put.vary);
        for (string name; getline(names, name, ',');) {
            response.vary.push_back(name);
            response.body += "/" + (headers.count(name) ? headers.at(name) : "-");
        }
        return response;
    };
    auto fetch = [&](const string& path, const Headers& headers) {
        calls += " fetch";
        return respond(path, headers);
    };
    auto refresh = [&](const string& path, const Headers& headers, Done done) {
        calls += " refresh";
        travelling.push_back({done, respond(path, headers)});
    };

    Edge edge(fetch, refresh);
    string line;
    getline(cin, line);
    while (q-- > 0) {
        getline(cin, line);
        istringstream words(line);
        string word, path, pair;
        int now;
        words >> word;
        if (word == "put") {
            words >> path;
            Put& put = origin[path];
            words >> put.text >> put.max_age >> put.swr >> put.rule >> put.vary;
        } else if (word == "get") {
            words >> now >> path;
            Headers headers;
            while (words >> pair) headers[pair.substr(0, pair.find('='))] = pair.substr(pair.find('=') + 1);
            calls.clear();
            Answer answer = edge.get(now, path, headers);
            cout << answer.mark << " " << answer.body << calls << "\n";
        } else if (!travelling.empty()) {
            words >> now;
            auto [done, response] = travelling.front();
            travelling.pop_front();
            done(now, word == "land" ? optional<Response>(response) : nullopt);
        }
    }
}
