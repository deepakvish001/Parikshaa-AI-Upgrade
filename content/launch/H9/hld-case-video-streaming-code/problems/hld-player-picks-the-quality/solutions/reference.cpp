#include <bits/stdc++.h>
using namespace std;

class Player {
    vector<int> rates;
    int length, low, high, calm;
    deque<pair<long long, long long>> pieces;  // kbits and ms of the last three that arrived
    long long reserve = 0, seen = 0, asked = 0;
    int last = 0, count = 0;

    // Brings the reserve up to date: the video has played since the last call.
    void play_until(long long now) {
        reserve = max(0LL, reserve - (now - seen));
        seen = now;
    }

    int goal(int top) const {
        long long kbits = 0, ms = 0;
        for (auto [size, took] : pieces) kbits += size, ms += took;
        long long speed = kbits * 1000 / ms;
        int best = 0;
        for (int q = 0; q <= top; q++)
            if (rates[q] * 5LL <= speed * 4) best = q;
        return best;
    }

    int decide(int top) {
        int counted = exchange(count, 0);
        if (pieces.empty() || reserve < low) return 0;
        int wanted = goal(top);
        if (wanted > last) {
            if (counted + 1 == calm) return last + 1;
            count = counted + 1;
            return last;
        }
        return wanted < last && reserve >= high && last <= top ? last : wanted;
    }

public:
    Player(const vector<int>& rates, int length, int low, int high, int calm)
        : rates(rates), length(length), low(low), high(high), calm(calm) {}

    int pick(long long now, int top) {
        play_until(now);
        asked = now;
        last = decide(top);
        return last;
    }

    void got(long long now, long long kbits) {
        play_until(now);
        reserve += length;
        pieces.push_back({kbits, now - asked});
        if (pieces.size() > 3) pieces.pop_front();
    }
};

// ---- The program around your class: the clock and the network. ----
struct Net {
    long long at, kbps;
};

// The ms at which a piece asked for at now has arrived whole.
long long arrival(deque<Net>& net, long long now, long long kbits) {
    long long bits = kbits * 1000;
    while (net.size() > 1 && net[1].at <= now) net.pop_front();
    while (net.size() > 1 && bits > (net[1].at - now) * net[0].kbps) {
        bits -= (net[1].at - now) * net[0].kbps;
        now = net[1].at;
        net.pop_front();
    }
    return now + (bits + net[0].kbps - 1) / net[0].kbps;
}

int main() {
    int q, secs, low, high, calm;
    string line;
    cin >> q >> secs >> low >> high >> calm >> ws;
    getline(cin, line);
    stringstream words(line);
    vector<int> rates{istream_iterator<int>(words), {}};
    Player player(rates, secs * 1000, low, high, calm);
    deque<Net> net;
    long long now = 0;
    for (int i = 2; i < q; i++) {
        string kind;
        long long a, b;
        cin >> kind >> a >> b;
        if (kind == "net") {
            net.push_back({a, b});
            continue;
        }
        now += a;
        int quality = player.pick(now, b);
        cout << now << " " << quality << "\n";
        long long kbits = (long long)rates.at(quality) * secs;
        now = arrival(net, now, kbits);
        player.got(now, kbits);
    }
}
