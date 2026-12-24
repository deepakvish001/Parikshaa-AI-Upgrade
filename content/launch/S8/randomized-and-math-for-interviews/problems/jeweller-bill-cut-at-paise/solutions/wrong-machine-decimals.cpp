#include <bits/stdc++.h>
using namespace std;

// Return weight * rate cut to two decimals, as text.
string billAmount(const string& weight, const string& rate) {
    int decimals = 0;
    auto digitsOf = [&](const string& s) {
        string out;
        size_t point = s.find('.');
        if (point != string::npos) decimals += s.size() - point - 1;
        for (char ch : s)
            if (ch != '.') out.push_back(ch);
        return out;
    };
    string a = digitsOf(weight), b = digitsOf(rate);
    vector<int> cell(a.size() + b.size(), 0);
    for (size_t i = 0; i < a.size(); i++) {
        for (size_t j = 0; j < b.size(); j++) {
            cell[i + j + 1] += (a[i] - '0') * (b[j] - '0');  // viz: times
        }
    }
    for (int place = (int)cell.size() - 1; place > 0; place--) {
        cell[place - 1] += cell[place] / 10;
        cell[place] %= 10;
    }
    string text;
    for (int d : cell) text.push_back(char('0' + d));
    if (decimals < 2) text += string(2 - decimals, '0');
    else text.resize(max(0, (int)text.size() - (decimals - 2)));
    size_t lead = text.find_first_not_of('0');
    text = lead == string::npos ? "" : text.substr(lead);
    if (text.size() < 3) text = string(3 - text.size(), '0') + text;
    text.insert(text.size() - 2, ".");
    return text;
}

int main() {
    string weight, rate;
    cin >> weight >> rate;
    long double paise = floorl(stold(weight) * stold(rate) * 100);
    cout << fixed << setprecision(2) << paise / 100 << '\n';
    return 0;
}
