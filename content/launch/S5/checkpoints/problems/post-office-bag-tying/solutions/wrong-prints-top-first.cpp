#include <bits/stdc++.h>
using namespace std;

// Return the grades of the pile, bottom to top.
vector<int> tieBags(const vector<int>& grades) {
    vector<int> pile;
    for (int grade : grades) {
        while (!pile.empty() && pile.back() == grade) {
            pile.pop_back();
            grade++;
        }
        pile.push_back(grade);  // viz: put
    }
    reverse(pile.begin(), pile.end());
    return pile;
}

int main() {
    int n;
    cin >> n;
    vector<int> grades(n);
    for (int& g : grades) cin >> g;
    vector<int> pile = tieBags(grades);
    cout << pile.size() << '\n';
    for (size_t i = 0; i < pile.size(); i++) cout << (i ? " " : "") << pile[i];
    cout << '\n';
    return 0;
}
