#include <bits/stdc++.h>
using namespace std;

const string ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";

using Big = __int128;  // up to about 1.7 * 10^38

class CardCodes {
    size_t width;

public:
    explicit CardCodes(int width) : width(width) {}

    string encode(long long n) {
        string out;
        for (; n > 0; n /= ALPHABET.size()) out += ALPHABET[n % ALPHABET.size()];
        while (out.size() < width) out += ALPHABET[0];
        return string(out.rbegin(), out.rend());
    }

    optional<Big> decode(const string& text) {
        if (text.size() < width) return nullopt;
        if (text.size() > width && text[0] == ALPHABET[0]) return nullopt;
        Big n = 0;
        for (char c : text) {
            size_t worth = ALPHABET.find(c);
            if (worth == string::npos) return nullopt;
            n = n * ALPHABET.size() + worth;
        }
        return n;
    }
};

// ---- The program around your class. ----
string written(Big n) {
    if (n < 0) return "-" + written(-n);
    return (n >= 10 ? written(n / 10) : "") + char('0' + int(n % 10));
}

int main() {
    int q, width;
    cin >> q >> width;
    CardCodes codes(width);
    string line;
    getline(cin, line);
    for (int i = 1; i < q; i++) {
        getline(cin, line);
        istringstream words(line);
        string kind, text;
        words >> kind >> text;
        if (kind == "code") {
            cout << codes.encode(stoll(text)) << "\n";
        } else {
            optional<Big> n = codes.decode(text);
            cout << (n ? written(*n) : "bad") << "\n";
        }
    }
}
