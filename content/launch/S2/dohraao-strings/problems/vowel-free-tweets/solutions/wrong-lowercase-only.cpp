#include <bits/stdc++.h>
using namespace std;

// Wrong: checks only the small vowels, so capital A, E, I, O, U stay in the tweet and are not counted.
int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string tweet, kept;
    getline(cin, tweet);
    long long removed = 0;
    for (char c : tweet) {
        if (c == 'a' || c == 'e' || c == 'i' || c == 'o' || c == 'u') removed++;
        else kept += c;
    }
    cout << kept << '\n' << removed << '\n';
    return 0;
}
