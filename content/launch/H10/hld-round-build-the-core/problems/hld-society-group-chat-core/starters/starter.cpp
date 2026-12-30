#include <bits/stdc++.h>
using namespace std;

using Push = function<void(const string& user, const string& group, int number, const string& text)>;

class Chat {
    Push push;

public:
    Chat(Push push) : push(push) {}

    void join(const string& group, const string& user) {
        // TODO
    }

    void leave(const string& group, const string& user) {
    }

    int post(const string& group, const string& user, const string& id, const string& text) {
        return 0;
    }

    void online(const string& user) {
    }

    void offline(const string& user) {
    }

    void got(const string& user, const string& group, int number) {
    }

    void read(const string& user, const string& group, int number) {
    }

    map<string, int> unread(const string& user) {
        return {};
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
