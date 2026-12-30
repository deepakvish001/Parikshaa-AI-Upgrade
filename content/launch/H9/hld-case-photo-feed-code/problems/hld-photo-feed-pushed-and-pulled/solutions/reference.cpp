#include <bits/stdc++.h>
using namespace std;

class Feed {
    int limit;
    unordered_map<string, set<string>> followers;  // maker -> people
    unordered_map<string, set<string>> following;  // person -> makers
    unordered_map<string, vector<int>> pushed;     // person -> ids, old to new
    unordered_map<string, vector<int>> kept;       // maker -> ids, old to new
    unordered_map<int, string> maker_of;           // only for posts that are not deleted

public:
    Feed(int limit) : limit(limit) {}

    void follow(const string& person, const string& maker) {
        followers[maker].insert(person);
        following[person].insert(maker);
    }

    void unfollow(const string& person, const string& maker) {
        followers[maker].erase(person);
        following[person].erase(maker);
    }

    int post(const string& maker, int pid) {
        maker_of[pid] = maker;
        const set<string>& crowd = followers[maker];
        if ((int)crowd.size() >= limit) {
            kept[maker].push_back(pid);
            return 0;
        }
        for (const string& person : crowd) pushed[person].push_back(pid);
        return crowd.size();
    }

    // delete in the statement
    bool remove(int pid) {
        return maker_of.erase(pid) > 0;
    }

    vector<int> page(const string& person, int before, int size) {
        const set<string>& makers = following[person];
        vector<int> found;
        // The newest posts of one list that the person can see; no list can give more than size of them.
        auto gather = [&](const vector<int>& ids) {
            int taken = 0;
            for (auto pid = ids.rbegin(); pid != ids.rend() && taken < size; ++pid) {
                auto post = maker_of.find(*pid);
                if ((before > 0 && *pid >= before) || post == maker_of.end() || !makers.count(post->second)) continue;
                found.push_back(*pid);
                taken++;
            }
        };
        gather(pushed[person]);
        for (const string& maker : makers) gather(kept[maker]);
        sort(found.rbegin(), found.rend());
        if ((int)found.size() > size) found.resize(size);
        return found;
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
