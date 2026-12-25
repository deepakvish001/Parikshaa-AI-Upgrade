#include <iostream>
#include <utility>
#include <vector>
using namespace std;

struct Node {
    static long long alive, made;
    int stop;
    Node* next;
    Node(int s) : stop(s), next(nullptr) { alive++; made++; }
    Node(const Node&) = delete;
    ~Node() { alive--; }
};
long long Node::alive = 0;
long long Node::made = 0;

class TripChain {
    Node* head = nullptr;
    Node* tail = nullptr;
    int len = 0;

    void clear() {
        while (head) {
            Node* after = head->next;
            delete head;
            head = after;
        }
        tail = nullptr;
        len = 0;
    }
    void copyFrom(const TripChain& other) {
        for (Node* p = other.head; p; p = p->next) add(p->stop);
    }
    void take(TripChain& other) {
        head = other.head;
        tail = other.tail;
        len = other.len;
        other.head = other.tail = nullptr;
        other.len = 0;
    }

public:
    TripChain() = default;
    TripChain(const TripChain& other) { copyFrom(other); }
    TripChain(TripChain&& other) noexcept { take(other); }
    TripChain& operator=(const TripChain& other) {
        if (this != &other) {
            clear();
            copyFrom(other);
        }
        return *this;
    }
    TripChain& operator=(TripChain&& other) noexcept {
        if (this != &other) {
            clear();
            take(other);
        }
        return *this;
    }
    ~TripChain() { clear(); }

    void add(int stop) {
        Node* node = new Node(stop);
        if (tail) tail->next = node;
        else head = node;
        tail = node;
        len++;
    }
    void dropFirst() {
        if (!head) return;
        Node* gone = head;
        head = head->next;
        if (!head) tail = nullptr;
        delete gone;
        len--;
    }
    int length() const { return len; }
    long long total() const {
        long long sum = 0;
        for (Node* p = head; p; p = p->next) sum += p->stop;
        return sum;
    }
    int first() const { return head ? head->stop : -1; }
};

int main() {
    int k, q;
    cin >> k >> q;
    {
        vector<TripChain> boards(k + 1);
        vector<TripChain> archive;
        while (q--) {
            int op, a;
            cin >> op >> a;
            if (op == 1) {
                int x;
                cin >> x;
                boards[a].add(x);
            } else if (op == 2) {
                boards[a].dropFirst();
            } else if (op == 3 || op == 4) {
                int b;
                cin >> b;
                if (op == 3) boards[a] = boards[b];
                else boards[a] = std::move(boards[b]);
            } else if (op == 5) {
                archive.push_back(boards[a]);
            } else if (op == 6) {
                archive.push_back(std::move(boards[a]));
            } else {
                int i;
                cin >> i;
                boards[a] = archive[i];
            }
            const TripChain& c = boards[a];
            cout << c.length() << ' ' << c.first() << ' ' << c.total() << ' ' << Node::alive << ' ' << Node::made << '\n';
        }
    }
    cout << "end " << Node::alive << '\n';
    return 0;
}
