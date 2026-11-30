#include <bits/stdc++.h>
using namespace std;

const int MAX_CARD = 1000000;
int cnt[MAX_CARD + 1];

// A card number joins the answer at the moment its box reaches 2, so it is counted once.
int countRepeated(const vector<int>& cards) {
    int repeated = 0;
    for (int card : cards) {
        cnt[card]++;
        if (cnt[card] == 2) {
            repeated++;  // viz: repeat
        }
    }
    for (int card : cards) cnt[card] = 0;  // reset only the boxes this test touched
    return repeated;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int t;
    cin >> t;
    string out;
    while (t--) {
        int n;
        cin >> n;
        vector<int> cards(n);
        for (int k = 0; k < n; k++) cin >> cards[k];
        int answer = countRepeated(cards);
        out += to_string(answer);  // viz: print
        out += '\n';
    }
    cout << out;
    return 0;
}
