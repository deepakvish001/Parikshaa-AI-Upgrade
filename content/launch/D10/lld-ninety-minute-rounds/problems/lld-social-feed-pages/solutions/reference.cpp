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

struct Member {
    string name;
    set<string> follows, blocked;
    set<int> hidden;
    vector<shared_ptr<Filter>> filters;

    bool sees(const Post& post) const {
        if (post.author != name && !follows.count(post.author)) return false;
        if (hidden.count(post.id)) return false;
        return all_of(filters.begin(), filters.end(), [&](auto& f) { return f->allows(post); });
    }
};

class Network {
    map<string, Member> members;
    map<int, Post> posts;
    int made = 0;

    bool arePair(const string& name, const string& other) const {
        return name != other && members.count(name) && members.count(other);
    }
    bool isAuthor(const string& name, int id) const {
        auto it = posts.find(id);
        return it != posts.end() && it->second.author == name;
    }
    vector<int> feed(const string& name) const {
        vector<int> ids;
        auto me = members.find(name);
        if (me == members.end()) return ids;
        for (auto it = posts.rbegin(); it != posts.rend(); ++it)
            if (me->second.sees(it->second)) ids.push_back(it->first);
        return ids;
    }

public:
    bool join(const string& name) { return members.insert({name, Member{name, {}, {}, {}, {}}}).second; }
    bool follow(const string& name, const string& other) {
        if (!arePair(name, other) || members[name].blocked.count(other) || members[other].blocked.count(name)) return false;
        return members[name].follows.insert(other).second;
    }
    bool unfollow(const string& name, const string& other) {
        return arePair(name, other) && members[name].follows.erase(other);
    }
    bool block(const string& name, const string& other) {
        if (!arePair(name, other) || !members[name].blocked.insert(other).second) return false;
        members[name].follows.erase(other);
        members[other].follows.erase(name);
        return true;
    }
    bool unblock(const string& name, const string& other) {
        return arePair(name, other) && members[name].blocked.erase(other);
    }
    int post(const string& name, const string& text) {
        if (!members.count(name)) return 0;
        made++;
        posts[made] = Post{made, name, text};
        return made;
    }
    bool editPost(const string& name, int id, const string& text) {
        if (!isAuthor(name, id)) return false;
        posts[id].text = text;
        return true;
    }
    bool deletePost(const string& name, int id) { return isAuthor(name, id) && posts.erase(id); }
    bool hide(const string& name, int id) {
        return members.count(name) && posts.count(id) && members[name].hidden.insert(id).second;
    }
    bool addFilter(const string& name, shared_ptr<Filter> filter) {
        if (!members.count(name)) return false;
        members[name].filters.push_back(filter);
        return true;
    }
    Page page(const string& name, int before, int size) const {
        vector<int> items;
        for (int id : feed(name)) {
            if (before != 0 && id >= before) continue;
            if ((int)items.size() == size) return {items, items.back()};
            items.push_back(id);
        }
        return {items, 0};
    }
    int newer(const string& name, int after) const {
        auto ids = feed(name);
        return count_if(ids.begin(), ids.end(), [&](int id) { return id > after; });
    }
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
