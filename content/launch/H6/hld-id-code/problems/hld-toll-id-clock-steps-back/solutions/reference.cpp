#include <bits/stdc++.h>
using namespace std;

class TollIds {
    long long epoch, booth, slip;
    int boothBits, seqBits;
    long long last = -1, seq = 0;  // no time is below 0, so the first call is after last

public:
    TollIds(long long epoch, int boothBits, int seqBits, int booth, long long slip)
        : epoch(epoch), booth(booth), slip(slip), boothBits(boothBits), seqBits(seqBits) {}

    long long make(long long now) {
        if (now > last) {
            last = now;
            seq = 0;
        } else if (last - now > slip) {
            return -(last - now);
        } else if (seq + 1 == 1LL << seqBits) {
            return -(last + 1 - now);
        } else {
            seq++;
        }
        return ((last - epoch) << boothBits | booth) << seqBits | seq;
    }
};

// ---- The program around your class. ----
int main() {
    int q, boothBits, seqBits;
    long long epoch, slip;
    cin >> q >> epoch >> boothBits >> seqBits >> slip;
    map<int, TollIds> booths;
    for (int i = 1; i < q; i++) {
        int booth;
        long long now;
        cin >> booth >> now;
        long long answer = booths.try_emplace(booth, epoch, boothBits, seqBits, booth, slip).first->second.make(now);
        if (answer < 0) cout << "wait ";
        cout << (answer < 0 ? -answer : answer) << "\n";
    }
}
