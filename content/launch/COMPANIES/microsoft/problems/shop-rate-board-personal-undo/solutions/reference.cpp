#include <bits/stdc++.h>
using namespace std;

struct PriceBoard {
    struct Change { int clerk, item, price, prev; };
    vector<Change> log;
    vector<int> top = vector<int>(10001, -1);
    vector<vector<int>> done = vector<vector<int>>(10001), undone = vector<vector<int>>(10001);

    string set(int clerk, int item, int price) {
        log.push_back({clerk, item, price, top[item]});
        top[item] = (int)log.size() - 1;
        done[clerk].push_back(top[item]);
        undone[clerk].clear();
        return "OK";
    }
    string remove(int clerk, int item) {
        if (price(item) == "NONE") return "NO_ITEM";
        return set(clerk, item, 0);
    }
    string undo(int clerk) {
        if (done[clerk].empty()) return "NOTHING_TO_UNDO";
        int k = done[clerk].back();
        if (top[log[k].item] != k) return "BLOCKED";
        top[log[k].item] = log[k].prev;
        done[clerk].pop_back();
        undone[clerk].push_back(k);
        return "OK";
    }
    string redo(int clerk) {
        if (undone[clerk].empty()) return "NOTHING_TO_REDO";
        int k = undone[clerk].back();
        if (top[log[k].item] != log[k].prev) return "BLOCKED";
        top[log[k].item] = k;
        undone[clerk].pop_back();
        done[clerk].push_back(k);
        return "OK";
    }
    string price(int item) {
        int k = top[item];
        if (k < 0 || log[k].price == 0) return "NONE";
        return to_string(log[k].price);
    }
    string who(int item) {
        int k = top[item];
        return k < 0 ? string("NONE") : to_string(log[k].clerk);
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
