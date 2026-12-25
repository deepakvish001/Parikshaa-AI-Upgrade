#include <iostream>
#include <memory>
#include <vector>
using namespace std;

struct Coach {
    static int alive;
    int no;
    unique_ptr<Coach> next;
    Coach(int n) : no(n) { alive++; }
    ~Coach() { alive--; }
};
int Coach::alive = 0;

class Rake {
    unique_ptr<Coach> head;
    Coach* tail = nullptr;
    int len = 0;

public:
    Rake() = default;
    ~Rake() {
        while (head) removeFront();
    }
    void addFront(int no) {
        auto coach = make_unique<Coach>(no);
        coach->next = std::move(head);
        head = std::move(coach);
        if (!tail) tail = head.get();
        len++;
    }
    void addBack(int no) {
        if (!head) {
            addFront(no);
            return;
        }
        tail->next = make_unique<Coach>(no);
        tail = tail->next.get();
        len++;
    }
    void removeFront() {
        if (!head) return;
        head = std::move(head->next);
        if (!head) tail = nullptr;
        len--;
    }
    void reverse() {
        unique_ptr<Coach> done;
        tail = head.get();
        while (head) {
            unique_ptr<Coach> rest = std::move(head->next);
            head->next = std::move(done);
            done = std::move(head);
            head = std::move(rest);
        }
        head = std::move(done);
    }
    void removeAll(int no) {
        unique_ptr<Coach>* link = &head;
        tail = nullptr;
        while (*link) {
            if ((*link)->no == no) {
                *link = std::move((*link)->next);
                len--;
                if (*link) {
                    tail = link->get();
                    link = &(*link)->next;
                }
            } else {
                tail = link->get();
                link = &(*link)->next;
            }
        }
    }
    void couple(Rake& other) {
        if (this == &other || !other.head) return;
        if (head) tail->next = std::move(other.head);
        else head = std::move(other.head);
        tail = other.tail;
        len += other.len;
        other.tail = nullptr;
        other.len = 0;
    }
    int length() const { return len; }
    int front() const { return head ? head->no : -1; }
    int back() const { return tail ? tail->no : -1; }
    vector<int> numbers() const {
        vector<int> all;
        for (Coach* c = head.get(); c; c = c->next.get()) all.push_back(c->no);
        return all;
    }
};

int main() {
    int q;
    cin >> q;
    Rake rakes[3];
    while (q--) {
        int op, r;
        cin >> op >> r;
        Rake& rake = rakes[r];
        if (op == 3) rake.removeFront();
        else if (op == 4) rake.reverse();
        else {
            int x;
            cin >> x;
            if (op == 1) rake.addFront(x);
            else if (op == 2) rake.addBack(x);
            else if (op == 5) rake.removeAll(x);
            else rake.couple(rakes[x]);
        }
        cout << rake.length() << ' ' << rake.front() << ' ' << rake.back() << ' ' << Coach::alive << '\n';
    }
    for (int r = 1; r <= 2; r++) {
        cout << "rake";
        for (int no : rakes[r].numbers()) cout << ' ' << no;
        cout << '\n';
    }
    return 0;
}
