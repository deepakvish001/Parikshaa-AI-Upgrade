#include <bits/stdc++.h>
using namespace std;

struct PriceBoard {
    struct Change { int clerk, item, price, serial, below; };
    vector<Change> active;                              // every active change, in order
    vector<vector<Change>> undone = vector<vector<Change>>(10001);
    int serial = 0;

    int lastOfItem(int item) {
        for (int k = (int)active.size() - 1; k >= 0; k--)
            if (active[k].item == item) return k;
        return -1;
    }
    int lastOfClerk(int clerk) {
        for (int k = (int)active.size() - 1; k >= 0; k--)
            if (active[k].clerk == clerk) return k;
        return -1;
    }
    int topSerial(int item) {
        int k = lastOfItem(item);
        return k < 0 ? 0 : active[k].serial;
    }
    string set(int clerk, int item, int price) {
        int below = topSerial(item);
        active.push_back({clerk, item, price, ++serial, below});
        undone[clerk].clear();
        return "OK";
    }
    string remove(int clerk, int item) {
        if (price(item) == "NONE") return "NO_ITEM";
        return set(clerk, item, 0);
    }
    string undo(int clerk) {
        int k = lastOfClerk(clerk);
        if (k < 0) return "NOTHING_TO_UNDO";
        if (topSerial(active[k].item) != active[k].serial) return "BLOCKED";
        undone[clerk].push_back(active[k]);
        active.erase(active.begin() + k);
        return "OK";
    }
    string redo(int clerk) {
        if (undone[clerk].empty()) return "NOTHING_TO_REDO";
        Change c = undone[clerk].back();
        if (topSerial(c.item) != c.below) return "BLOCKED";
        undone[clerk].pop_back();
        active.push_back(c);
        return "OK";
    }
    string price(int item) {
        int k = lastOfItem(item);
        return k < 0 || active[k].price == 0 ? "NONE" : to_string(active[k].price);
    }
    string who(int item) {
        int k = lastOfItem(item);
        return k < 0 ? string("NONE") : to_string(active[k].clerk);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    PriceBoard board;
    while (q--) {
        string word, reply;
        int first, item, price;
        cin >> word >> first;
        if (word == "SET") {
            cin >> item >> price;
            reply = board.set(first, item, price);
        } else if (word == "REMOVE") {
            cin >> item;
            reply = board.remove(first, item);
        } else if (word == "UNDO") reply = board.undo(first);
        else if (word == "REDO") reply = board.redo(first);
        else if (word == "PRICE") reply = board.price(first);
        else reply = board.who(first);
        cout << reply << '\n';  // viz: reply
    }
}
