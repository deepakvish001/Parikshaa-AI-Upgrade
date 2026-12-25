#include <bits/stdc++.h>
using namespace std;

struct PriceBoard {
    // TODO: your data goes here

    string set(int clerk, int item, int price) {
        // TODO: your code here
        return "OK";
    }
    string remove(int clerk, int item) {
        // TODO: your code here
        return "OK";
    }
    string undo(int clerk) {
        // TODO: your code here
        return "OK";
    }
    string redo(int clerk) {
        // TODO: your code here
        return "OK";
    }
    string price(int item) {
        // TODO: your code here
        return "NONE";
    }
    string who(int item) {
        // TODO: your code here
        return "NONE";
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
