#include <bits/stdc++.h>
using namespace std;

class TollIds {
public:
    TollIds(long long epoch, int boothBits, int seqBits, int booth, long long slip) {
        // TODO: the settings, and what the booth remembers
    }

    long long make(long long now) {
        return 0;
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
