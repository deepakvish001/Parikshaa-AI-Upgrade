#include <bits/stdc++.h>
using namespace std;

class Player {
public:
    Player(const vector<int>& rates, int length, int low, int high, int calm) {
        // TODO: the settings, and what the player remembers
    }

    int pick(long long now, int top) {
        return 0;
    }

    void got(long long now, long long kbits) {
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
