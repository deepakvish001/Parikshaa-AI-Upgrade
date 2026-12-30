#include <bits/stdc++.h>
using namespace std;

class Feed {
public:
    Feed(int limit) {
        // TODO: the lists of the people and of the makers
    }

    void follow(const string& person, const string& maker) {
    }

    void unfollow(const string& person, const string& maker) {
    }

    int post(const string& maker, int pid) {
        return 0;
    }

    // delete in the statement
    bool remove(int pid) {
        return false;
    }

    vector<int> page(const string& person, int before, int size) {
        return {};
    }
};

// ---- The program around your class. ----
int main() {
    int q, limit;
    cin >> q >> limit;
    Feed feed(limit);
    for (int i = 1; i < q; i++) {
        string word, name, maker;
        int pid, before, size;
        cin >> word;
        if (word == "follow") {
            cin >> name >> maker;
            feed.follow(name, maker);
        } else if (word == "unfollow") {
            cin >> name >> maker;
            feed.unfollow(name, maker);
        } else if (word == "post") {
            cin >> maker >> pid;
            cout << "post " << pid << " " << feed.post(maker, pid) << "\n";
        } else if (word == "delete") {
            cin >> pid;
            cout << "delete " << pid << (feed.remove(pid) ? " yes\n" : " no\n");
        } else {
            cin >> name >> before >> size;
            vector<int> ids = feed.page(name, before, size);
            cout << name << (ids.empty() ? ": -" : ":");
            for (int id : ids) cout << " " << id;
            cout << "\n";
        }
    }
}
