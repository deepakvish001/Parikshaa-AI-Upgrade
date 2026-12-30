#include <bits/stdc++.h>
using namespace std;

class Router {
public:
    Router(int slow, int badFor, int goodFor, int hold) {
        // TODO: the settings, and what you know of each region
    }

    string route(int now, optional<int> home, optional<int> second) {
        return "home";
    }
};

// ---- The program around your class. ----
optional<int> result(const string& word) {
    if (word == "x") return nullopt;
    return stoi(word);
}

int main() {
    int q, slow, badFor, goodFor, hold;
    cin >> q >> slow >> badFor >> goodFor >> hold;
    Router router(slow, badFor, goodFor, hold);
    string before = "home";
    for (int i = 1; i < q; i++) {
        int now;
        string home, second;
        cin >> now >> home >> second;
        string region = router.route(now, result(home), result(second));
        cout << now << " " << region << (region == before ? "\n" : " moved\n");
        before = region;
    }
}
