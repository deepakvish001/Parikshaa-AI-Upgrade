#include <bits/stdc++.h>
using namespace std;

using Push = function<void(const string& user, const string& group, int number, const string& text)>;

class Chat {
    Push push;

    struct Message {
        string user, text;
    };

    struct Marks {
        int got, read;
    };

    struct Group {
        vector<Message> log;  // message n at place n - 1
        map<string, Marks> members;
        map<pair<string, string>, int> given;  // user and id: number

        // The numbers of all messages by others above a mark.
        vector<int> above(const string& user, int mark) const {
            vector<int> out;
            for (int n = mark + 1; n <= (int)log.size(); n++)
                if (log[n - 1].user != user) out.push_back(n);
            return out;
        }
    };

    map<string, Group> groups;
    set<string> awake;

public:
    Chat(Push push) : push(push) {}

    void join(const string& group, const string& user) {
        Group& g = groups[group];
        int last = (int)g.log.size();
        g.members.insert({user, {last, last}});  // does nothing for a member
    }

    void leave(const string& group, const string& user) { groups[group].members.erase(user); }

    int post(const string& group, const string& user, const string& id, const string& text) {
        Group& g = groups[group];
        if (!g.members.count(user)) return 0;
        auto [it, fresh] = g.given.insert({{user, id}, (int)g.log.size() + 1});
        int number = it->second;
        if (!fresh) return number;
        g.log.push_back({user, text});
        for (auto& [member, marks] : g.members)
            if (member != user && awake.count(member)) push(member, group, number, text);
        return number;
    }

    void online(const string& user) {
        awake.insert(user);
        for (auto& [name, g] : groups) {
            auto it = g.members.find(user);
            if (it == g.members.end()) continue;
            for (int n : g.above(user, it->second.got)) push(user, name, n, g.log[n - 1].text);
        }
    }

    void offline(const string& user) { awake.erase(user); }

    void got(const string& user, const string& group, int number) {
        Group& g = groups[group];
        auto it = g.members.find(user);
        if (it != g.members.end()) it->second.got = max(it->second.got, min(number, (int)g.log.size()));
    }

    void read(const string& user, const string& group, int number) {
        got(user, group, number);
        Group& g = groups[group];
        auto it = g.members.find(user);
        if (it != g.members.end()) it->second.read = max(it->second.read, min(number, (int)g.log.size()));
    }

    map<string, int> unread(const string& user) {
        map<string, int> counts;
        for (auto& [name, g] : groups) {
            auto it = g.members.find(user);
            if (it == g.members.end()) continue;
            int count = (int)g.above(user, it->second.read).size();
            if (count > 0) counts[name] = count;
        }
        return counts;
    }
};

// ---- The program around your class: it plays the phones and the network. ----
int main() {
    vector<pair<string, string>> pushes;  // user, line
    Chat chat([&](const string& user, const string& group, int number, const string& text) {
        pushes.push_back({user, user + " " + group + " " + to_string(number) + " " + text});
    });
    int q;
    cin >> q;
    while (q-- > 0) {
        string kind, a, b, id, text;
        int number;
        cin >> kind >> a;
        if (kind != "online" && kind != "offline" && kind != "unread") cin >> b;
        if (kind == "join") chat.join(a, b);
        if (kind == "leave") chat.leave(a, b);
        if (kind == "online") chat.online(a);
        if (kind == "offline") chat.offline(a);
        if (kind == "got") cin >> number, chat.got(a, b, number);
        if (kind == "read") cin >> number, chat.read(a, b, number);
        if (kind == "post") {
            cin >> id >> text;
            number = chat.post(a, b, id, text);
            cout << (number == 0 ? "refused" : a + " " + to_string(number)) << "\n";
            stable_sort(pushes.begin(), pushes.end(), [](auto& x, auto& y) { return x.first < y.first; });
        }
        if (kind == "unread") {
            map<string, int> counts = chat.unread(a);
            cout << a;
            for (auto& [group, count] : counts) cout << " " << group << "=" << count;
            cout << (counts.empty() ? " nothing\n" : "\n");
        }
        for (auto& [user, line] : pushes) cout << "  to " << line << "\n";
        pushes.clear();
    }
}
