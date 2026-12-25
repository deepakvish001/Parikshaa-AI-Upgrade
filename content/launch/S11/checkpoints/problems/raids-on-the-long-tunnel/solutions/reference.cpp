#include <bits/stdc++.h>
using namespace std;

struct Block {
    long long a, b, size;  // left = a + now, right = b - now, unless that side is a wall
    int born, speed;
    bool wallLeft, wallRight;
};

// Raid i happens at minute t[i] on cells l[i]..r[i]. Return the q counts.
vector<long long> hidingPlaces(int w, const vector<int>& t, const vector<int>& l, const vector<int>& r) {
    const long long wallKey = -10000000000LL;
    map<long long, Block> blocks;
    priority_queue<tuple<long long, long long, int>, vector<tuple<long long, long long, int>>, greater<tuple<long long, long long, int>>> dying;
    long long base = 0, rate = 0;
    vector<long long> answer;
    for (size_t i = 0; i < t.size(); i++) {
        long long now = t[i], lo = l[i], hi = r[i];
        while (!dying.empty() && get<0>(dying.top()) <= now) {
            auto [when, key, born] = dying.top();
            dying.pop();
            auto it = blocks.find(key);
            if (it == blocks.end() || it->second.born != born) continue;
            base -= it->second.size;
            rate -= it->second.speed;
            blocks.erase(it);
        }
        auto it = blocks.lower_bound(lo - 1 - now);
        if (it != blocks.begin()) {
            auto before = prev(it);
            long long right = before->second.wallRight ? w : before->second.b - now;
            if (right >= lo - 1) it = before;
        }
        while (it != blocks.end()) {
            const Block& old = it->second;
            long long left = old.wallLeft ? 1 : old.a + now;
            if (left > r[i] + 1LL) break;
            long long right = old.wallRight ? w : old.b - now;
            lo = min(lo, left);
            hi = max(hi, right);
            base -= old.size;
            rate -= old.speed;
            it = blocks.erase(it);  // viz: merge
        }
        Block made;
        made.wallLeft = lo == 1;
        made.wallRight = hi == w;
        made.a = lo - now;
        made.b = hi + now;
        made.born = i;
        made.size = (made.wallRight ? w : made.b) - (made.wallLeft ? 1 : made.a) + 1;
        made.speed = !made.wallLeft + !made.wallRight;
        long long key = made.wallLeft ? wallKey : made.a;
        blocks[key] = made;
        base += made.size;
        rate += made.speed;
        if (!made.wallLeft && !made.wallRight) dying.push({(made.b - made.a) / 2 + 1, key, made.born});
        else if (!made.wallLeft) dying.push({w - made.a + 1, key, made.born});
        else if (!made.wallRight) dying.push({made.b, key, made.born});
        answer.push_back(w - (base - rate * now));  // viz: count
    }
    return answer;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int w, q;
    cin >> w >> q;
    vector<int> t(q), l(q), r(q);
    for (int i = 0; i < q; i++) cin >> t[i] >> l[i] >> r[i];
    for (long long x : hidingPlaces(w, t, l, r)) cout << x << ' ';
    cout << '\n';
    return 0;
}
