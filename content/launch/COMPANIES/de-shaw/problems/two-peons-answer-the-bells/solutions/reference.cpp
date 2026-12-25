#include <bits/stdc++.h>
using namespace std;

long long fewestSteps(int L, long long p, long long q, vector<long long>& rooms) {
    vector<long long> idle = {q, p};
    vector<long long> value = {llabs(p - rooms[0]), llabs(q - rooms[0])};
    vector<int> start = {0, 0};
    size_t head = 0;
    long long shift = 0;
    for (int i = 1; i < (int)rooms.size(); i++) {
        long long room = rooms[i];
        long long sw = LLONG_MAX;
        for (size_t k = head; k < value.size(); k++) sw = min(sw, value[k] + llabs(idle[k] - room));
        sw += shift;  // viz: bell
        shift += llabs(room - rooms[i - 1]);
        idle.push_back(rooms[i - 1]);
        value.push_back(sw - shift);
        start.push_back(i);
        while (i - start[head] + 1 > L) head++;
    }
    long long best = LLONG_MAX;
    for (size_t k = head; k < value.size(); k++) best = min(best, value[k]);
    return best + shift;
}

int main() {
    int n, L;
    long long p, q;
    cin >> n >> L >> p >> q;
    vector<long long> rooms(n);
    for (auto& x : rooms) cin >> x;
    cout << fewestSteps(L, p, q, rooms) << endl;
}
