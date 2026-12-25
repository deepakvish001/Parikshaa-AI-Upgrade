#include <algorithm>
#include <deque>
#include <iostream>
#include <iterator>
#include <vector>
using namespace std;

void addFront(deque<int>& reel, const vector<int>& clip) {
    deque<int> fresh(clip.begin(), clip.end());
    copy(reel.begin(), reel.end(), back_inserter(fresh));
    reel = fresh;
}

void addBack(deque<int>& reel, const vector<int>& clip) {
    copy(clip.begin(), clip.end(), back_inserter(reel));
}

void addAfterTitle(deque<int>& reel, const vector<int>& clip) {
    auto place = reel.empty() ? reel.begin() : reel.begin() + 1;
    copy(clip.begin(), clip.end(), inserter(reel, place));
}

vector<int> lastFrames(const deque<int>& reel, int m) {
    int take = m < (int)reel.size() ? m : (int)reel.size();
    return vector<int>(reel.rbegin(), reel.rbegin() + take);
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    deque<int> reel;
    while (q--) {
        int kind;
        cin >> kind;
        if (kind == 4) {
            int m;
            cin >> m;
            vector<int> got = lastFrames(reel, m);
            if (got.empty()) cout << '-';
            for (size_t i = 0; i < got.size(); i++) cout << (i ? " " : "") << got[i];
            cout << '\n';
            continue;
        }
        int x, k;
        cin >> x >> k;
        vector<int> clip;
        for (int j = 0; j < k; j++) clip.push_back(x + j);
        if (kind == 1) addFront(reel, clip);
        else if (kind == 2) addBack(reel, clip);
        else addAfterTitle(reel, clip);
    }
    long long check = 0;
    for (int v : reel) check = (check * 131 + v) % 1000000007;
    cout << reel.size() << ' ' << check << '\n';
    return 0;
}
