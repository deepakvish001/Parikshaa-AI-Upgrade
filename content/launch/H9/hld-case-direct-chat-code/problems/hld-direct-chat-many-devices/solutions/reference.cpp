#include <bits/stdc++.h>
using namespace std;

// One message as sync returns it.
struct Message {
    int number;
    string text;
};

class Chat {
    struct Sent {
        string sender, text;
    };

    map<string, vector<string>> devices;
    int batch;
    map<string, string> owner;
    map<string, int> saved, seen;
    vector<Sent> log;                        // message n is at n - 1
    map<pair<string, string>, int> numbers;  // device and key -> number

    // The highest number that any device of this person has named.
    int furthest(map<string, int>& said, const string& person) {
        int best = 0;
        for (const string& device : devices[person]) best = max(best, said[device]);
        return best;
    }

public:
    Chat(const map<string, vector<string>>& devices, int batch) : devices(devices), batch(batch) {
        for (auto& [person, own] : devices)
            for (const string& device : own) owner[device] = person;
    }

    int send(const string& device, const string& key, const string& text) {
        int& number = numbers[{device, key}];
        if (number == 0) {
            log.push_back({owner[device], text});
            number = log.size();
        }
        return number;
    }

    vector<Message> sync(const string& device, int upto) {
        saved[device] = max(saved[device], upto);
        int end = min<int>(upto + batch, log.size());
        vector<Message> part;
        for (int i = upto; i < end; i++) part.push_back({i + 1, log[i].text});
        return part;
    }

    void read(const string& device, int upto) {
        seen[device] = max(seen[device], upto);
        saved[device] = max(saved[device], upto);
    }

    string mark(int number) {
        const string& sender = log[number - 1].sender;
        const string& other = devices.begin()->first == sender ? devices.rbegin()->first : devices.begin()->first;
        if (furthest(seen, other) >= number) return "read";
        return furthest(saved, other) >= number ? "delivered" : "sent";
    }

    int unread(const string& person) {
        return count_if(log.begin() + furthest(seen, person), log.end(), [&](const Sent& m) { return m.sender != person; });
    }
};

// ---- The program around your class. ----
int main() {
    int q, batch;
    cin >> q >> batch >> ws;
    map<string, vector<string>> devices;
    for (int i = 0; i < 2; i++) {
        string line, name, device;
        getline(cin, line);
        istringstream words(line);
        words >> name;
        while (words >> device) devices[name].push_back(device);
    }
    Chat chat(devices, batch);
    for (int i = 3; i < q; i++) {
        string word, who, key, text;
        int number;
        cin >> word;
        if (word == "send") {
            cin >> who >> key >> text;
            cout << who << " " << chat.send(who, key, text) << "\n";
        } else if (word == "sync") {
            cin >> who >> number;
            vector<Message> got = chat.sync(who, number);
            cout << who << (got.empty() ? ": -" : ":");
            for (const Message& m : got) cout << " " << m.number << "=" << m.text;
            cout << "\n";
        } else if (word == "read") {
            cin >> who >> number;
            chat.read(who, number);
        } else if (word == "mark") {
            cin >> number;
            cout << number << " " << chat.mark(number) << "\n";
        } else {
            cin >> who;
            cout << who << " " << chat.unread(who) << "\n";
        }
    }
}
