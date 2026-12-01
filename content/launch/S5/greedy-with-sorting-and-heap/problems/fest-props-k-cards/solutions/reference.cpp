#include <bits/stdc++.h>
using namespace std;

// Prop i costs full[i], or card[i] with one of the k discount cards (one card per prop).
// Buy as many different props as possible within the budget.
// Each step buys the cheapest NEXT prop, choosing between:
//   A) the cheapest prop not yet bought, at full price;
//   B) the prop with the cheapest card price, plus the cost of freeing a card:
//      0 while a card is still unused, else (full - card) of a prop that holds a card,
//      which then pays full price instead (the regret).
int mostProps(const vector<long long>& full, const vector<long long>& card, int k, long long budget) {
    int n = full.size();
    vector<bool> bought(n, false);
    using P = pair<long long, int>;
    priority_queue<P, vector<P>, greater<P>> byFull, byCard;
    for (int i = 0; i < n; i++) {
        byFull.push({full[i], i});
        byCard.push({card[i], i});
    }
    priority_queue<long long, vector<long long>, greater<long long>> freeCard;  // cost of getting a card
    for (int j = 0; j < k; j++) freeCard.push(0);
    int count = 0;
    while (true) {
        while (!byFull.empty() && bought[byFull.top().second]) byFull.pop();
        while (!byCard.empty() && bought[byCard.top().second]) byCard.pop();
        if (byFull.empty()) break;
        long long fullCost = byFull.top().first;
        bool cardOk = !freeCard.empty();
        long long cardCost = cardOk ? byCard.top().first + freeCard.top() : 0;
        if (cardOk && cardCost < fullCost) {
            if (cardCost > budget) break;
            budget -= cardCost;
            int i = byCard.top().second;
            byCard.pop();
            freeCard.pop();
            freeCard.push(full[i] - card[i]);  // viz: card
            bought[i] = true;
        } else {
            if (fullCost > budget) break;
            budget -= fullCost;
            int i = byFull.top().second;
            byFull.pop();
            bought[i] = true;  // viz: full
        }
        count++;
    }
    return count;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n, k;
        long long m;
        cin >> n >> k >> m;
        vector<long long> full(n), card(n);
        for (int j = 0; j < n; j++) cin >> full[j] >> card[j];
        out += to_string(mostProps(full, card, k, m));
        out += '\n';
    }
    cout << out;
    return 0;
}
