#include <bits/stdc++.h>
using namespace std;

struct Result {
    string kind; // "right", "wrong" or "closed"
    int gained, score, lives;
    bool over;
};

struct Presenter {
    virtual ~Presenter() = default;
    virtual string show(const Result& result) const = 0;
};

class OldQuiz {
    // The old quiz. It works, but its rules read the words of the screen.
    string key, last;
    int lives, at = 0, score = 0;

public:
    OldQuiz(const string& key, int lives) : key(key), lives(lives) {}
    string answer(char letter) {
        if (at == (int)key.size() || lives == 0) return "the quiz is over, score " + to_string(score);
        if (key[at] == letter) {
            int gained = last.rfind("right", 0) == 0 ? 15 : 10;
            score += gained;
            last = "right, " + to_string(gained) + " points, score " + to_string(score);
        } else {
            lives--;
            last = "wrong, " + to_string(lives) + (lives == 1 ? " life" : " lives") + " left";
        }
        at++;
        if (at == (int)key.size() || lives == 0) last += " - the end, score " + to_string(score);
        return last;
    }
};

class Quiz {
public:
    Quiz(const string& key, int lives) {} // TODO
    Result answer(char letter) { return {"closed", 0, 0, 0, true}; }
};

class EnglishPresenter : public Presenter {
public:
    string show(const Result& result) const override { return ""; }
};

class HinglishPresenter : public Presenter {
public:
    string show(const Result& result) const override { return ""; }
};

// ---- The program around your classes. ----
class CodePresenter : public Presenter {
public:
    string show(const Result& r) const override {
        return r.kind + " " + to_string(r.gained) + " " + to_string(r.score) + " " + to_string(r.lives) +
               (r.over ? " yes" : " no");
    }
};

int main() {
    map<string, shared_ptr<Presenter>> presenters;
    presenters["en"] = make_shared<EnglishPresenter>();
    presenters["hi"] = make_shared<HinglishPresenter>();
    presenters["code"] = make_shared<CodePresenter>();
    string chosen = "en";
    vector<Quiz> quizzes;
    vector<vector<Result>> first;
    int q;
    cin >> q;
    while (q--) {
        string name, key;
        int lives, i;
        char letter;
        cin >> name;
        if (name == "quiz") {
            cin >> key >> lives;
            quizzes.push_back(Quiz(key, lives));
            first.push_back({});
        } else if (name == "say") {
            cin >> chosen;
        } else {
            cin >> i;
            i--;
            if (name == "again") {
                cout << (first[i].empty() ? "-" : presenters[chosen]->show(first[i][0])) << "\n";
                continue;
            }
            cin >> letter;
            Result result = quizzes[i].answer(letter);
            if (first[i].empty()) first[i].push_back(result);
            if (name == "try") cout << presenters[chosen]->show(result) << "\n";
            else for (const char* p : {"en", "hi", "code"}) cout << presenters[p]->show(result) << "\n";
        }
    }
}
