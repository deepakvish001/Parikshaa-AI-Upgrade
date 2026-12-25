#include <bits/stdc++.h>
using namespace std;

// Fills book with n strings and returns the number of even splits, or returns -1.
int splitSkins(int n, const vector<int>& s, vector<string>& book) {
    vector<int> order(n);
    iota(order.begin(), order.end(), 0);
    sort(order.begin(), order.end(), [&](int a, int b) { return s[a] < s[b]; });
    int run = 0;
    for (int k = 1; k <= n; k++) {
        run += s[order[k - 1]];
        if (run < k * (k - 1)) return -1;
    }
    if (run != n * (n - 1)) return -1;
    vector<int> wins(n), odd;
    for (int i = 0; i < n; i++) wins[i] = s[i] / 2;
    for (int i : order)
        if (s[i] % 2 == 1) odd.push_back(i);
    for (size_t t = 1; t < odd.size(); t += 2) wins[odd[t]]++;
    book.assign(n, string(n, '0'));
    vector<int> left = order;
    while (!left.empty()) {
        sort(left.begin(), left.end(), [&](int a, int b) { return wins[a] < wins[b]; });
        int p = left.back();  // viz: seat
        left.pop_back();
        book[p][p] = '.';
        for (int k = 0; k < (int)left.size(); k++) {
            int q = left[k];
            if (k < wins[p]) {
                book[p][q] = '2';
            } else {
                book[q][p] = '2';
                wins[q]--;
            }
        }
    }
    for (size_t t = 1; t < odd.size(); t += 2) {
        int low = odd[t - 1], high = odd[t];
        if (book[low][high] == '2') {
            for (int z = 0; z < n; z++) {
                if (book[high][z] == '2' && book[z][low] == '2') {
                    swap(book[high][z], book[z][high]);
                    swap(book[z][low], book[low][z]);
                    break;
                }
            }
        }
        book[low][high] = book[high][low] = '1';
    }
    return (int)odd.size() / 2;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<int> s(n);
    for (int& x : s) cin >> x;
    vector<string> book;
    int even = splitSkins(n, s, book);
    cout << even << '\n';
    if (even >= 0)
        for (const string& row : book) cout << row << '\n';
    return 0;
}
