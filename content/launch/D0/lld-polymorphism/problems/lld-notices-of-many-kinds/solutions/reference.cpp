#include <bits/stdc++.h>
using namespace std;

struct Notice {
    virtual ~Notice() = default;
    virtual string text() const = 0;
};

class LostNotice : public Notice {
    string item;
    int room;

public:
    LostNotice(string item, int room) : item(move(item)), room(room) {}
    string text() const override { return "lost " + item + ", ask in room " + to_string(room); }
};

class MatchNotice : public Notice {
    string home, away;
    int hour;

public:
    MatchNotice(string home, string away, int hour) : home(move(home)), away(move(away)), hour(hour) {}
    string text() const override { return "match " + home + " vs " + away + " at " + to_string(hour); }
};

class NoticeBoard {
    vector<shared_ptr<Notice>> notices;

public:
    void pin(shared_ptr<Notice> notice) { notices.push_back(move(notice)); }
    vector<string> announce() const {
        vector<string> texts;
        for (const auto& notice : notices) texts.push_back(notice->text());
        return texts;
    }
};

// ---- The program around your classes. ----
int today = 0;

class ExamNotice : public Notice {
    string subject;
    int on;

public:
    ExamNotice(string subject, int days) : subject(move(subject)), on(today + days) {}
    string text() const override {
        int left = on - today;
        return "exam " + subject + (left > 0 ? " in " + to_string(left) + " days" : " is over");
    }
};

int main() {
    int q;
    cin >> q;
    NoticeBoard boards[3];
    while (q--) {
        string name, a, b;
        int board, n;
        cin >> name;
        if (name == "day") { today++; continue; }
        cin >> board;
        if (name == "lost") { cin >> a >> n; boards[board].pin(make_shared<LostNotice>(a, n)); }
        else if (name == "match") { cin >> a >> b >> n; boards[board].pin(make_shared<MatchNotice>(a, b, n)); }
        else if (name == "exam") { cin >> a >> n; boards[board].pin(make_shared<ExamNotice>(a, n)); }
        else {
            auto texts = boards[board].announce();
            if (texts.empty()) cout << "-\n";
            for (const auto& t : texts) cout << t << "\n";
        }
    }
}
