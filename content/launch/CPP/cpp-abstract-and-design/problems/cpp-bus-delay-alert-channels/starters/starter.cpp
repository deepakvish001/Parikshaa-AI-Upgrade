#include <cctype>
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

// Write Channel, its subclasses and makeChannel here.
class Channel {
public:
    virtual ~Channel() = default;
    virtual bool send(const string& msg, string& line) = 0;
};
unique_ptr<Channel> makeChannel(const string& kind, const string& name) {
    return nullptr;
}

int main() {
    int q;
    cin >> q;
    vector<unique_ptr<Channel>> channels;
    while (q--) {
        string op;
        cin >> op;
        if (op == "add") {
            string kind, name;
            cin >> kind >> name;
            auto c = makeChannel(kind, name);
            if (c) channels.push_back(move(c));
        } else {
            string msg;
            cin >> msg;
            int sent = 0;
            for (auto& c : channels) {
                string line;
                if (c->send(msg, line)) {
                    cout << line << '\n';
                    sent++;
                }
            }
            cout << "sent " << sent << '\n';
        }
    }
    return 0;
}
