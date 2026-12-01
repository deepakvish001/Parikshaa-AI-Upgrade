#include <bits/stdc++.h>
using namespace std;

struct Person {
    string name;
    int age;
};

// Two running bests in one loop. Strict > and < keep the first person on a tie.
// old and young are references (&), so the caller's variables get both answers.
void oldestAndYoungest(const vector<Person>& people, int& old, int& young) {
    old = 0;
    young = 0;
    for (int i = 1; i < (int)people.size(); i++) {
        int age = people[i].age;  // viz: look
        if (age > people[old].age) {
            old = i;  // viz: older
        }
        if (age < people[young].age) {
            young = i;  // viz: younger
        }
    }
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
