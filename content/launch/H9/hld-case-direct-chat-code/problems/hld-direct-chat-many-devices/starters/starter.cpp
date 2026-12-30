#include <bits/stdc++.h>
using namespace std;

// One message as sync returns it.
struct Message {
    int number;
    string text;
};

class Chat {
public:
    Chat(const map<string, vector<string>>& devices, int batch) {
        // TODO: the messages, and what each device has said
    }

    int send(const string& device, const string& key, const string& text) {
        return 0;
    }

    vector<Message> sync(const string& device, int saved) {
        return {};
    }

    void read(const string& device, int upto) {
    }

    string mark(int number) {
        return "sent";
    }

    int unread(const string& person) {
        return 0;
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
