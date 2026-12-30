#include <bits/stdc++.h>
using namespace std;

// Given: send(provider, id) is true if provider "A" or "B" took the message.
using Send = function<bool(const string& provider, const string& id)>;

// A message that was dropped, and why.
struct Drop {
    string id, reason;
};

class Desk {
public:
    Desk(int cap, int life, Send send) {
        // TODO: keep the settings and what the desk must remember
    }

    void choose(const string& user, bool on, int start, int end) {
    }

    bool take(int now, const string& id, const string& user, const string& kind) {
        return true;
    }

    vector<Drop> run(int now, int room) {
        return {};
    }
};

// ---- The program around your class. ----
int main() {
    int q, cap, life;
    cin >> q >> cap >> life;
    set<string> broken;
    Desk desk(cap, life, [&](const string& provider, const string& id) {
        if (broken.count(provider)) return false;
        cout << id << " sent " << provider << "\n";
        return true;
    });

    for (int i = 1; i < q; i++) {
        string word, user, id, kind, on, provider;
        int now, start, end, room;
        cin >> word;
        if (word == "choose") {
            cin >> user >> on >> start >> end;
            desk.choose(user, on == "on", start, end);
        } else if (word == "take") {
            cin >> now >> id >> user >> kind;
            cout << id << (desk.take(now, id, user, kind) ? " queued\n" : " repeat\n");
        } else if (word == "run") {
            cin >> now >> room;
            cout << "run " << now << "\n";
            for (const Drop& drop : desk.run(now, room)) cout << drop.id << " dropped " << drop.reason << "\n";
        } else {
            cin >> provider;
            if (word == "down") broken.insert(provider);
            else broken.erase(provider);
        }
    }
}
