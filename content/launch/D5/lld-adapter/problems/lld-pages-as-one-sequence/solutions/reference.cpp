#include <bits/stdc++.h>
using namespace std;

// Holds the items and writes down which pages it was asked for.
struct PageServer {
    int pageSize;
    vector<string> items, asked;

    vector<string> fetch(int number) {
        asked.push_back(to_string(number));
        int from = (number - 1) * pageSize, to = min(from + pageSize, (int)items.size());
        return vector<string>(items.begin() + from, items.begin() + to);
    }
};

class PageReader {
    shared_ptr<PageServer> server;

public:
    explicit PageReader(shared_ptr<PageServer> server) : server(move(server)) {}
    virtual ~PageReader() = default;
    int pageSize() const { return server->pageSize; }
    int pageCount() const { return ((int)server->items.size() + server->pageSize - 1) / server->pageSize; }
    virtual vector<string> loadPage(int number) { return server->fetch(number); }
};

struct Rows {
    virtual ~Rows() = default;
    virtual int size() = 0;
    virtual string get(int index) = 0;
    virtual vector<string> take(int start, int count) = 0;
};

class PagedRows : public PageReader, public Rows {
    map<int, vector<string>> kept;

    const vector<string>& page(int number) {
        auto it = kept.find(number);
        if (it == kept.end()) it = kept.emplace(number, loadPage(number)).first;
        return it->second;
    }

public:
    explicit PagedRows(shared_ptr<PageServer> server) : PageReader(move(server)) {}

    int size() override {
        int pages = pageCount();
        return pages == 0 ? 0 : (pages - 1) * pageSize() + (int)page(pages).size();
    }

    string get(int index) override {
        vector<string> found = take(index, 1);
        return found.empty() ? "none" : found[0];
    }

    vector<string> take(int start, int count) override {
        int perPage = pageSize(), end = min(start + count, pageCount() * perPage);
        vector<string> items;
        for (int place = start; place < end; place++) {
            const vector<string>& now = page(place / perPage + 1);
            if (place % perPage < (int)now.size()) items.push_back(now[place % perPage]);
        }
        return items;
    }
};

// ---- The program around your classes. ----
void show(const vector<string>& list) {
    if (list.empty()) cout << "-";
    for (size_t i = 0; i < list.size(); i++) cout << (i ? " " : "") << list[i];
    cout << "\n";
}

void oldProgram(PageReader& reader, int number) { show(reader.loadPage(number)); }

int main() {
    int q, a, b;
    cin >> q;
    map<string, shared_ptr<PageServer>> servers;
    map<string, shared_ptr<PagedRows>> all;
    while (q--) {
        string name, who;
        cin >> name >> who;
        if (name == "open") {
            cin >> a >> b;
            vector<string> items(b);
            for (auto& item : items) cin >> item;
            servers[who] = make_shared<PageServer>(PageServer{a, items, {}});
            all[who] = make_shared<PagedRows>(servers[who]);
            continue;
        }
        Rows& rows = *all[who];
        if (name == "size") cout << rows.size() << "\n";
        else if (name == "get") { cin >> a; cout << rows.get(a) << "\n"; }
        else if (name == "take") { cin >> a >> b; show(rows.take(a, b)); }
        else if (name == "page") { cin >> a; oldProgram(*all[who], a); }
        else {
            show(servers[who]->asked);
            servers[who]->asked.clear();
        }
    }
}
