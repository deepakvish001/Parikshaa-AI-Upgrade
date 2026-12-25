#include <bits/stdc++.h>
using namespace std;

// join(g): the next person, of group g, arrives. serve(): the person served, or -1.
class SlipLine {
    struct Slip {
        int group;
        int written;
        deque<int> waiting;
    };
    int k;
    int person = 0;
    list<Slip> line;
    unordered_map<int, list<Slip>::iterator> newest;

  public:
    explicit SlipLine(int limit) {
        k = limit;
    }

    void join(int g) {
        int num = ++person;
        auto found = line.end();
        for (auto it = line.begin(); it != line.end(); ++it)
            if (it->group == g) found = it;
        if (found == line.end() || found->written == k) {
            line.push_back({g, 0, {}});
            found = prev(line.end());
        }
        Slip& slip = *found;
        slip.written++;
        slip.waiting.push_back(num);  // viz: join
    }

    int serve() {
        if (line.empty()) return -1;
        Slip& front = line.front();
        int who = front.waiting.front();
        front.waiting.pop_front();
        if (front.waiting.empty()) {
            auto found = newest.find(front.group);
            if (found != newest.end() && found->second == line.begin()) newest.erase(found);
            line.pop_front();  // viz: leave
        }
        return who;
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q, k;
    cin >> q >> k;
    SlipLine counter(k);
    while (q--) {
        char command;
        cin >> command;
        if (command == 'J') {
            int g;
            cin >> g;
            counter.join(g);
        } else {
            cout << counter.serve() << '\n';
        }
    }
    return 0;
}
