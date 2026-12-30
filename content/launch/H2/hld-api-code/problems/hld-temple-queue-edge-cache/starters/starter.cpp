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
    Fetch fetch;
    Refresh refresh;

public:
    Edge(Fetch fetch, Refresh refresh) : fetch(fetch), refresh(refresh) {
        // TODO: what does the edge keep?
    }

    Answer get(int now, const string& path, const Headers& headers) {
        return {"miss", fetch(path, headers).body};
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
