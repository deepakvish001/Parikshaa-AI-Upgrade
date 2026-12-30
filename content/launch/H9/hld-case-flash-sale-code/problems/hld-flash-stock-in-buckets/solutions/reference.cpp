#include <bits/stdc++.h>
using namespace std;

class Stock {
    struct Hold {
        int end, number, buyer;
    };

    int total, k, keep, pace, made = 0;
    vector<int> lamps, second, handed;  // for each bucket; handed counts within its second
    unordered_map<int, int> holds;      // buyer -> the number of the hold
    deque<Hold> line;                   // every hold made, the oldest first
    unordered_set<int> paid;

    void giveBack(int buyer) {
        holds.erase(buyer);
        lamps[buyer % k]++;
    }

    // Give back every hold that has run out; a number that is no longer the buyer's hold is only dropped.
    void sweep(int now) {
        while (!line.empty() && line.front().end <= now) {
            Hold old = line.front();
            line.pop_front();
            auto it = holds.find(old.buyer);
            if (it != holds.end() && it->second == old.number) giveBack(old.buyer);
        }
    }

    void refill(int home) {
        int& source = *max_element(lamps.begin(), lamps.end());  // the first of equals
        int moved = (source + 1) / 2;
        source -= moved;
        lamps[home] += moved;
    }

public:
    Stock(int total, int k, int keep, int pace) : total(total), k(k), keep(keep), pace(pace), lamps(k, total / k), second(k, -1), handed(k, 0) {
        for (int i = 0; i < total % k; i++) lamps[i]++;
    }

    string hold(int now, int buyer) {
        sweep(now);
        if (holds.count(buyer) || paid.count(buyer)) return "again";
        if ((int)paid.size() == total) return "sold out";
        if ((int)(paid.size() + holds.size()) == total) return "wait";
        int home = buyer % k;
        if (second[home] != now) second[home] = now, handed[home] = 0;
        if (handed[home] == pace) return "busy";
        if (lamps[home] == 0) refill(home);
        lamps[home]--;
        handed[home]++;
        holds[buyer] = ++made;
        line.push_back({now + keep, made, buyer});
        return "held";
    }

    string pay(int now, int buyer) {
        sweep(now);
        if (paid.count(buyer)) return "again";
        if (!holds.erase(buyer)) return "no hold";
        paid.insert(buyer);
        return "paid";
    }

    string cancel(int now, int buyer) {
        sweep(now);
        if (!holds.count(buyer)) return "no hold";
        giveBack(buyer);
        return "freed";
    }

    vector<int> free(int now) {
        sweep(now);
        return lamps;
    }
};

// ---- The program around your class. ----
int main() {
    int q, total, k, keep, pace;
    cin >> q >> total >> k >> keep >> pace;
    Stock stock(total, k, keep, pace);
    for (int i = 1; i < q; i++) {
        string kind;
        int now, buyer;
        cin >> kind >> now;
        if (kind == "free") {
            cout << "free";
            for (int lamps : stock.free(now)) cout << " " << lamps;
            cout << "\n";
            continue;
        }
        cin >> buyer;
        string answer = kind == "hold" ? stock.hold(now, buyer) : kind == "pay" ? stock.pay(now, buyer) : stock.cancel(now, buyer);
        cout << buyer << " " << answer << "\n";
    }
}
