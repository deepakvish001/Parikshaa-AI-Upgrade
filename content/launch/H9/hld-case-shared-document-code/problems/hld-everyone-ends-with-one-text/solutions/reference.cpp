#include <bits/stdc++.h>
using namespace std;

// What one phone changed. kind is "ins", "del" or "none".
struct Change {
    int phone;
    string kind;
    int pos;
    string text;
};

// What a phone sends to the server.
struct Message {
    int seen;
    Change change;
};

// Given: the text after the change.
string apply(string text, Change change) {
    if (change.kind == "ins") text.insert(change.pos, change.text);
    if (change.kind == "del") text.erase(change.pos, 1);
    return text;
}

Change transform(Change a, const Change& b) {
    if (a.kind == "none" || b.kind == "none") return a;
    if (b.kind == "ins") {
        bool before = b.pos < a.pos || (b.pos == a.pos && (a.kind == "del" || b.phone < a.phone));
        if (before) a.pos += b.text.size();
    } else if (b.pos < a.pos) {
        a.pos--;
    } else if (b.pos == a.pos && a.kind == "del") {
        return {a.phone, "none", 0, ""};
    }
    return a;
}

class Server {
public:
    string text;

    Server(const string& text) : text(text) {}

    Change place(int seen, Change change) {
        for (size_t i = seen; i < placed.size(); i++) change = transform(change, placed[i]);
        placed.push_back(change);
        text = apply(text, change);
        return change;
    }

private:
    vector<Change> placed;
};

class Phone {
public:
    int number;
    string text;

    Phone(int number, const string& text) : number(number), text(text) {}

    void local(const Change& change) {
        text = apply(text, change);
        waiting.push_back(change);
    }

    optional<Message> next() {
        if (sent || waiting.empty()) return nullopt;
        sent = true;
        return Message{seen, waiting.front()};
    }

    void arrived(Change change) {
        seen++;
        if (change.phone == number) {
            waiting.pop_front();
            sent = false;
            return;
        }
        for (Change& mine : waiting) {
            Change before = mine;
            mine = transform(mine, change);
            change = transform(change, before);
        }
        text = apply(text, change);
    }

private:
    deque<Change> waiting;  // each one fits the server's text plus the ones before it
    int seen = 0;
    bool sent = false;      // the first waiting change is on its way
};

// ---- The program around your code: the teachers and the network. ----
int main() {
    int q, count;
    string start;
    cin >> q >> count >> start;
    if (start == "-") start = "";
    Server server(start);
    vector<Phone> phones;
    for (int i = 0; i < count; i++) phones.emplace_back(i + 1, start);
    vector<Change> placed;  // what the server returned, in its order
    vector<int> got(count);  // how many of them each phone has received

    auto up = [&](int i) {
        optional<Message> message = phones[i].next();
        if (!message) return false;
        placed.push_back(server.place(message->seen, message->change));
        return true;
    };
    auto down = [&](int i, int k) {
        int end = min((int)placed.size(), got[i] + k);
        while (got[i] < end) phones[i].arrived(placed[got[i]++]);
    };

    for (int line = 1; line < q; line++) {
        string word, typed;
        int i, number;
        cin >> word >> i;
        i--;
        int size = phones[i].text.size();
        if (word == "ins") {
            cin >> number >> typed;
            phones[i].local({i + 1, "ins", number % (size + 1), typed});
        } else if (word == "del") {
            cin >> number;
            if (size > 0) phones[i].local({i + 1, "del", number % size, ""});
        } else if (word == "up") {
            if (up(i)) cout << "[" << server.text << "]\n";
            else cout << "phone " << i + 1 << " sends nothing\n";
        } else {
            cin >> number;
            down(i, number);
            cout << "[" << phones[i].text << "]\n";
        }
    }
    for (int round = 0; round <= q; round++) {  // enough rounds to send and deliver all that is left
        for (int i = 0; i < count; i++) {
            up(i);
            down(i, placed.size());
        }
    }
    cout << "final\n[" << server.text << "]\n";
    for (const Phone& phone : phones) cout << "[" << phone.text << "]\n";
}
