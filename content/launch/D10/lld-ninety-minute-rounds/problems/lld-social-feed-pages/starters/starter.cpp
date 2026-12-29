#include <bits/stdc++.h>
using namespace std;

struct Post {
    int id;
    string author, text;
};

struct Page {
    vector<int> items;
    int next;
};

struct Filter {
    virtual ~Filter() = default;
    virtual bool allows(const Post& post) const = 0;
};

class Network {
public:
    bool join(const string& name) { return false; } // TODO
    bool follow(const string& name, const string& other) { return false; }
    bool unfollow(const string& name, const string& other) { return false; }
    bool block(const string& name, const string& other) { return false; }
    bool unblock(const string& name, const string& other) { return false; }
    int post(const string& name, const string& text) { return 0; }
    bool editPost(const string& name, int id, const string& text) { return false; }
    bool deletePost(const string& name, int id) { return false; }
    bool hide(const string& name, int id) { return false; }
    bool addFilter(const string& name, shared_ptr<Filter> filter) { return false; }
    Page page(const string& name, int before, int size) const { return {{}, 0}; }
    int newer(const string& name, int after) const { return 0; }
};

// ---- The program around your classes. ----
struct NoWord : Filter {
    string word;
    explicit NoWord(string word) : word(word) {}
    bool allows(const Post& post) const override { return post.text.find(word) == string::npos; }
};

struct NoAuthor : Filter {
    string name;
    explicit NoAuthor(string name) : name(name) {}
    bool allows(const Post& post) const override { return post.author != name; }
};

int main() {
    int q;
    cin >> q;
    map<string, Network> nets;
    Network* n = &nets["main"];
    while (q--) {
        string name, a, b, c;
        cin >> name >> a;
        if (name == "net") {
            n = &nets[a];
            continue;
        }
        if (name != "join") cin >> b;
        if (name == "edit" || name == "page") cin >> c;
        if (name == "post") { cout << n->post(a, b) << "\n"; continue; }
        if (name == "newer") { cout << n->newer(a, stoi(b)) << "\n"; continue; }
        if (name == "page") {
            Page page = n->page(a, stoi(b), stoi(c));
            for (int id : page.items) cout << id << " ";
            cout << (page.items.empty() ? "- " : "") << "next " << page.next << "\n";
            continue;
        }
        bool ok = name == "join" ? n->join(a) : name == "follow" ? n->follow(a, b)
                : name == "unfollow" ? n->unfollow(a, b) : name == "block" ? n->block(a, b)
                : name == "unblock" ? n->unblock(a, b) : name == "edit" ? n->editPost(a, stoi(b), c)
                : name == "delete" ? n->deletePost(a, stoi(b)) : name == "hide" ? n->hide(a, stoi(b))
                : name == "noword" ? n->addFilter(a, make_shared<NoWord>(b)) : n->addFilter(a, make_shared<NoAuthor>(b));
        cout << (ok ? "yes" : "no") << "\n";
    }
}
