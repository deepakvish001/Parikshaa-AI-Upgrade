#include <bits/stdc++.h>
using namespace std;

struct Person {
    string name;
    int age;
};

// Set old to the index of the oldest person and young to the index of the youngest.
// On a tie, use the first such person. old and young are references (&).
void oldestAndYoungest(const vector<Person>& people, int& old, int& young) {
    old = 0;
    young = 0;
    // TODO: your code here
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    int n;
    cin >> n;
    vector<Person> people(n);
    for (int i = 0; i < n; i++) cin >> people[i].name >> people[i].age;
    int old, young;
    oldestAndYoungest(people, old, young);
    cout << people[old].name << '\n' << people[young].name << '\n';
    return 0;
}
