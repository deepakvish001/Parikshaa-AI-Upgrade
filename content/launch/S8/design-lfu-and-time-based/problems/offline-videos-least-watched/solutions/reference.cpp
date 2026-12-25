#include <bits/stdc++.h>
using namespace std;

class OfflineShelf {
    struct Entry {
        int minute, uses;
        list<int>::iterator at;
    };
    int slots, fewest = 0;
    unordered_map<int, Entry> shelf;
    unordered_map<int, list<int>> group;  // oldest use at the front

    void bump(int video) {
        Entry& e = shelf[video];
        group[e.uses].erase(e.at);
        if (group[e.uses].empty() && fewest == e.uses) fewest++;
        e.uses++;
        group[e.uses].push_back(video);
        e.at = prev(group[e.uses].end());
    }

public:
    OfflineShelf(int slots) : slots(slots) {}
    int download(int video, int minute) {
        int removed = -1;
        if (shelf.count(video)) {
            bump(video);
            shelf[video].minute = minute;
        } else {
            if ((int)shelf.size() == slots) {
                removed = group[fewest].front();
                group[fewest].pop_front();
                shelf.erase(removed);
            }
            group[1].push_back(video);
            shelf[video] = {minute, 1, prev(group[1].end())};
            fewest = 1;
        }
        return removed;  // viz: down
    }
    int resume(int video) {
        if (!shelf.count(video)) return -1;
        bump(video);
        return shelf[video].minute;  // viz: res
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int slots, q;
    cin >> slots >> q;
    OfflineShelf shelf(slots);
    while (q--) {
        char op;
        int video, minute;
        cin >> op >> video;
        if (op == 'D') {
            cin >> minute;
            cout << shelf.download(video, minute) << '\n';
        } else {
            cout << shelf.resume(video) << '\n';
        }
    }
    return 0;
}
