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

class Quiz {
    string key;
    int lives, at = 0, score = 0;
    bool lastRight = false;

    bool over() const { return at == (int)key.size() || lives == 0; }
    Result result(const string& kind, int gained) const { return {kind, gained, score, lives, over()}; }

public:
    Quiz(const string& key, int lives) : key(key), lives(lives) {}
    Result answer(char letter) {
        if (over()) return result("closed", 0);
        bool right = key[at] == letter;
        int gained = !right ? 0 : lastRight ? 15 : 10;
        score += gained;
        if (!right) lives--;
        lastRight = right;
        at++;
        return result(right ? "right" : "wrong", gained);
    }
};

class EnglishPresenter : public Presenter {
public:
    string show(const Result& r) const override {
        string score = to_string(r.score);
        if (r.kind == "closed") return "the quiz is over, score " + score;
        string text = r.kind == "right"
                          ? "right, " + to_string(r.gained) + " points, score " + score
                          : "wrong, " + to_string(r.lives) + (r.lives == 1 ? " life" : " lives") + " left";
        return r.over ? text + " - the end, score " + score : text;
    }
};

class HinglishPresenter : public Presenter {
public:
    string show(const Result& r) const override {
        string score = to_string(r.score);
        if (r.kind == "closed") return "quiz khatam hai, score " + score;
        string text = r.kind == "right" ? "sahi, " + to_string(r.gained) + " ank, score " + score
                                        : "galat, " + to_string(r.lives) + " jaan baaki";
        return r.over ? text + " - samaapt, score " + score : text;
    }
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
