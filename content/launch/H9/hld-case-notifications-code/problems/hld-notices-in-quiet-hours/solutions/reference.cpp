#include <bits/stdc++.h>
using namespace std;

// Given: send(provider, id) is true if provider "A" or "B" took the message.
using Send = function<bool(const string& provider, const string& id)>;

// A message that was dropped, and why.
struct Drop {
    string id, reason;
};

class Desk {
    struct Message {
        string id, user;
        bool otp;
        int taken;
    };
    struct Choice {
        bool on = true;
        int start = 0, end = 0;

        bool isQuiet(int minute) const {
            return start <= end ? start <= minute && minute < end : minute >= start || minute < end;
        }
    };

    int cap, life;
    Send send;
    map<string, Choice> choices;
    set<string> seen;
    vector<Message> otps, offers;
    map<pair<string, int>, int> had;  // user and day -> offers delivered

    // "go", "wait", or the reason to drop the message.
    string check(const Message& m, int now) {
        if (m.otp) return now - m.taken > life ? "late" : "go";
        const Choice& choice = choices[m.user];
        if (!choice.on) return "off";
        if (choice.isQuiet(now % 1440)) return "wait";
        return had[{m.user, now / 1440}] >= cap ? "wait" : "go";
    }

    bool deliver(const string& id) {
        return send("A", id) || send("B", id);
    }

    // One pass over one kind; the messages that wait stay in their order.
    void goOver(vector<Message>& waiting, int now, int& room, vector<Drop>& dropped) {
        vector<Message> stay;
        for (const Message& m : waiting) {
            string verdict = room > 0 ? check(m, now) : "wait";
            if (verdict == "go" && deliver(m.id)) {
                room--;
                if (!m.otp) had[{m.user, now / 1440}]++;
            } else if (verdict == "go" || verdict == "wait") {
                stay.push_back(m);
            } else {
                dropped.push_back({m.id, verdict});
            }
        }
        waiting = stay;
    }

public:
    Desk(int cap, int life, Send send) : cap(cap), life(life), send(send) {}

    void choose(const string& user, bool on, int start, int end) {
        choices[user] = {on, start, end};
    }

    bool take(int now, const string& id, const string& user, const string& kind) {
        if (!seen.insert(id).second) return false;
        bool otp = kind == "otp";
        (otp ? otps : offers).push_back({id, user, otp, now});
        return true;
    }

    vector<Drop> run(int now, int room) {
        vector<Drop> dropped;
        goOver(otps, now, room, dropped);
        goOver(offers, now, room, dropped);
        return dropped;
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
