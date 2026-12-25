#include <bits/stdc++.h>
using namespace std;

typedef pair<int, int> Item;
typedef priority_queue<Item, vector<Item>, greater<Item>> MinHeap;
// Return the answer lines of the BUY commands, in order.
vector<string> runStore(int q, const vector<string>& kind, const vector<int>& a, const vector<int>& b) {
    vector<int> seller(1, 0), price(1, 0);
    vector<char> sold(1, 0), paused(100001, 0);
    vector<MinHeap> own(100001);
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<tuple<int, int, int>>> common;
    vector<string> out;
    auto offer = [&](int s) {
        MinHeap& h = own[s];
        while (!h.empty() && (sold[h.top().second] || price[h.top().second] != h.top().first)) h.pop();
        if (!h.empty() && !paused[s]) common.push({h.top().first, h.top().second, s});
    };
    for (int i = 0; i < q; i++) {
        const string& word = kind[i];  // viz: cmd
        if (word == "ADD") {
            int x = seller.size();
            seller.push_back(a[i]);
            price.push_back(b[i]);
            sold.push_back(0);
            own[a[i]].push({b[i], x});
            offer(a[i]);
        } else if (word == "PRICE") {
            int x = a[i];
            if (!sold[x]) {
                price[x] = b[i];
                own[seller[x]].push({b[i], x});
                offer(seller[x]);
            }
        } else if (word == "PAUSE") {
            paused[a[i]] = 1;
        } else if (word == "RESUME") {
            paused[a[i]] = 0;
            offer(a[i]);
        } else {
            string found = "-1";
            while (!common.empty()) {
                auto [p, x, s] = common.top();
                common.pop();
                if (!sold[x] && price[x] == p && !paused[s] && !own[s].empty() && own[s].top() == Item(p, x)) {
                    sold[x] = 1;
                    found = to_string(x) + " " + to_string(p);
                    offer(s);
                    break;
                }
            }
            out.push_back(found);
        }
    }
    return out;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int q;
    cin >> q;
    vector<string> kind(q);
    vector<int> a(q, 0), b(q, 0);
    for (int i = 0; i < q; i++) {
        cin >> kind[i];
        if (kind[i] != "BUY") cin >> a[i];
        if (kind[i] == "ADD" || kind[i] == "PRICE") cin >> b[i];
    }
    for (const string& line : runStore(q, kind, a, b)) cout << line << '\n';
    return 0;
}
