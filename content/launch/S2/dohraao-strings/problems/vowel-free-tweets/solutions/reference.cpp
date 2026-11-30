#include <bits/stdc++.h>
using namespace std;

bool isVowel(char c) {
    char low = (char)tolower((unsigned char)c);
    return low == 'a' || low == 'e' || low == 'i' || low == 'o' || low == 'u';
}

// Keep every character that is not a vowel, in order, and count the vowels.
string removeVowels(const string& tweet, long long& removed) {
    string kept;
    removed = 0;
    for (char c : tweet) {
        if (isVowel(c)) {
            removed++;  // viz: drop
        } else {
            kept += c;  // viz: keep
        }
    }
    return kept;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string tweet;
    getline(cin, tweet);
    long long removed;
    string shortTweet = removeVowels(tweet, removed);
    cout << shortTweet << '\n' << removed << '\n';
    return 0;
}
