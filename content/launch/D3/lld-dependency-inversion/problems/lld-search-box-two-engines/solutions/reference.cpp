#include <bits/stdc++.h>
using namespace std;

struct TitleSource {
    virtual ~TitleSource() = default;
    virtual vector<string> titles(const string& word, int limit) = 0;
};

struct WordIndex {
    virtual ~WordIndex() = default;
    virtual vector<int> lookup(const string& word) = 0;
    virtual string titleOf(int id) = 0;
};

struct PageServer {
    virtual ~PageServer() = default;
    virtual vector<string> query(const string& word, int page) = 0;
};

class IndexTitles : public TitleSource {
    shared_ptr<WordIndex> index;

public:
    explicit IndexTitles(shared_ptr<WordIndex> index) : index(move(index)) {}
    vector<string> titles(const string& word, int limit) override {
        vector<string> found;
        for (int id : index->lookup(word)) {
            if ((int)found.size() == limit) break;
            found.push_back(index->titleOf(id));
        }
        return found;
    }
};

class ServerTitles : public TitleSource {
    shared_ptr<PageServer> server;

public:
    explicit ServerTitles(shared_ptr<PageServer> server) : server(move(server)) {}
    vector<string> titles(const string& word, int limit) override {
        vector<string> found;
        for (int page = 0; (int)found.size() < limit; page++) {
            vector<string> group = server->query(word, page);
            found.insert(found.end(), group.begin(), group.end());
            if (group.size() < 3) break;
        }
        if ((int)found.size() > limit) found.resize(limit);
        return found;
    }
};

class SearchBox {
    shared_ptr<TitleSource> source;
    int limit;
    string last;  // empty: nothing is remembered
    vector<string> answer;

public:
    SearchBox(shared_ptr<TitleSource> source, int limit) : source(move(source)), limit(limit) {}
    vector<string> type(const string& word) {
        if (word.size() < 2) return {};
        if (word != last) {
            answer = source->titles(word, limit);
            last = word;
        }
        return answer;
    }
    void switchTo(shared_ptr<TitleSource> next) {
        source = move(next);
        last.clear();
    }
};

// ---- The program around your classes. ----
struct Library : WordIndex, PageServer {
    vector<pair<string, vector<string>>> pages;
    int calls = 0;
    vector<int> lookup(const string& word) override {
        calls++;
        vector<int> ids;
        for (int i = 0; i < (int)pages.size(); i++) {
            auto& words = pages[i].second;
            if (find(words.begin(), words.end(), word) != words.end()) ids.push_back(i);
        }
        return ids;
    }
    string titleOf(int id) override {
        calls++;
        return pages[id].first;
    }
    vector<string> query(const string& word, int page) override {
        vector<int> ids = lookup(word);
        reverse(ids.begin(), ids.end());
        vector<string> group;
        for (int i = page * 3; i < min((int)ids.size(), page * 3 + 3); i++) group.push_back(pages[ids[i]].first);
        return group;
    }
};

struct HouseTitles : TitleSource {
    shared_ptr<Library> library;
    explicit HouseTitles(shared_ptr<Library> library) : library(move(library)) {}
    vector<string> titles(const string& word, int limit) override {
        vector<string> all;
        for (int id : library->lookup(word)) all.push_back(library->pages[id].first);
        sort(all.begin(), all.end());
        if ((int)all.size() > limit) all.resize(limit);
        return all;
    }
};

int main() {
    int q, k;
    cin >> q;
    auto library = make_shared<Library>();
    auto source = [&](const string& engine) -> shared_ptr<TitleSource> {
        if (engine == "index") return make_shared<IndexTitles>(library);
        if (engine == "server") return make_shared<ServerTitles>(library);
        return make_shared<HouseTitles>(library);
    };
    unique_ptr<SearchBox> box;
    while (q--) {
        string name, word;
        cin >> name;
        if (name == "page") {
            cin >> word >> k;
            vector<string> words(k);
            for (auto& w : words) cin >> w;
            library->pages.push_back({word, words});
        } else if (name == "box") {
            cin >> word >> k;
            box = make_unique<SearchBox>(source(word), k);
        } else if (name == "switch") {
            cin >> word;
            box->switchTo(source(word));
        } else if (name == "type") {
            cin >> word;
            vector<string> got = box->type(word);
            for (size_t i = 0; i < got.size(); i++) cout << (i ? " " : "") << got[i];
            cout << (got.empty() ? "-\n" : "\n");
        } else {
            cout << library->calls << "\n";
            library->calls = 0;
        }
    }
}
