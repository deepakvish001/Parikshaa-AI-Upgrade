#include <bits/stdc++.h>
using namespace std;

class AutoStand {
    int s, w, count = 0;
    vector<int> stop, rides;
    vector<long long> freeAt;
    vector<int> money;  // too small for the total fare

public:
    AutoStand(int size, int wait, const vector<int>& stops) {
        s = size;
        w = wait;
        stop = stops;
        rides.assign(stops.size(), 0);
        freeAt.assign(stops.size(), 0);
        money.assign(stops.size(), 0);
    }

    string book(long long t, int start, int end) {
        if (start < 1 || start > s || end < 1 || end > s) return "BAD STOP";
        if (start == end) return "SAME STOP";
        int best = -1;
        long long bestPickup = 0;
        for (int i = 0; i < (int)stop.size(); i++) {
            long long pickup = max(t, freeAt[i]) + (start - stop[i] + s) % s;  // viz: look
            if (pickup - t <= w && (best < 0 || pickup < bestPickup || (pickup == bestPickup && freeAt[i] < freeAt[best]))) {
                best = i;
                bestPickup = pickup;
            }
        }
        if (best < 0) return "NO AUTO";
        int ride = (end - start + s) % s;
        long long fare = (long long)ride * (start > end ? 15 : 10);
        count++;
        rides[best]++;
        money[best] += fare;
        freeAt[best] = bestPickup + ride;
        stop[best] = end;
        return "BOOKED " + to_string(count) + " " + to_string(best + 1) + " " + to_string(fare) + " " + to_string(bestPickup);
    }

    string where(long long t, int a) {
        if (a < 1 || a > (int)stop.size()) return "NO SUCH AUTO";
        if (freeAt[a - 1] > t) return "BUSY " + to_string(stop[a - 1]) + " " + to_string(freeAt[a - 1]);
        return "FREE " + to_string(stop[a - 1]);
    }

    string earn(int a) {
        if (a < 1 || a > (int)stop.size()) return "NO SUCH AUTO";
        return to_string(rides[a - 1]) + " " + to_string(money[a - 1]);
    }
};

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int s, k, w, q;
    cin >> s >> k >> w >> q;
    vector<int> stops(k);
    for (int& x : stops) cin >> x;
    AutoStand app(s, w, stops);
    while (q--) {
        string command;
        cin >> command;
        if (command == "BOOK") {
            long long t;
            int start, end;
            cin >> t >> start >> end;
            cout << app.book(t, start, end) << '\n';
        } else if (command == "WHERE") {
            long long t;
            int a;
            cin >> t >> a;
            cout << app.where(t, a) << '\n';
        } else {
            int a;
            cin >> a;
            cout << app.earn(a) << '\n';
        }
    }
    return 0;
}
