#include <bits/stdc++.h>
using namespace std;

void go(const string& word, size_t i, const string& form, int run, vector<string>& forms) {
    string count = run ? to_string(run) : "";
    if (i == word.size()) {
        forms.push_back(form + count);  // viz: done
        return;
    }
    go(word, i + 1, form + count + word[i], 0, forms);  // viz: keep
    go(word, i + 1, form, run + 1, forms);
}

// Return every short form, keeping a letter before hiding it.
vector<string> shortForms(const string& word) {
    vector<string> forms;
    go(word, 0, "", 0, forms);
    return forms;
}

int main() {
    ios::sync_with_stdio(false);
    cin.tie(nullptr);
    string word;
    cin >> word;
    for (const string& form : shortForms(word)) cout << form << '\n';
    return 0;
}
