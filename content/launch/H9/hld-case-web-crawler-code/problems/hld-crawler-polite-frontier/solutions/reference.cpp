#include <bits/stdc++.h>
using namespace std;

class Frontier {
    using Page = tuple<int, int, string>;  // -priority, place, url: the smallest is the best
    struct Machine {
        set<Page> waiting;
        int pause, free_from = 0;
        bool out = false;  // one of its pages is being fetched
    };

    int gap, deep, limit;
    map<string, string> machine;             // site -> the name of its machine
    unordered_map<string, Machine> machines;
    unordered_map<string, Page> pages;       // every url that was ever queued
    unordered_map<string, int> queued;       // site -> its urls queued so far

    static string site_of(const string& url) { return url.substr(0, url.find('/')); }

public:
    Frontier(int gap, int deep, int limit, const map<string, string>& machine) : gap(gap), deep(deep), limit(limit), machine(machine) {
        for (auto& [site, name] : machine) machines[name].pause = gap;
    }

    string add(const string& url, int priority, int depth) {
        string site = site_of(url);
        if (depth > deep) return "deep";
        if (pages.count(url)) return "seen";
        if (queued[site] >= limit) return "full";
        queued[site]++;
        Page page{-priority, pages.size(), url};
        pages[url] = page;
        machines[machine[site]].waiting.insert(page);
        return "queued";
    }

    optional<string> take(int now) {
        Machine* best = nullptr;
        for (auto& [name, m] : machines) {
            if (m.out || m.free_from > now || m.waiting.empty()) continue;
            if (!best || *m.waiting.begin() < *best->waiting.begin()) best = &m;
        }
        if (!best) return nullopt;
        best->out = true;
        return get<2>(best->waiting.extract(best->waiting.begin()).value());
    }

    void done(int now, const string& url, bool ok) {
        Machine& m = machines[machine[site_of(url)]];
        m.pause = ok ? gap : min(2 * m.pause, 8 * gap);
        if (!ok) m.waiting.insert(pages[url]);
        m.out = false;
        m.free_from = now + m.pause;
    }
};

// ---- The program around your class. ----
int main() {
    int q, gap, deep, limit;
    cin >> q >> gap >> deep >> limit;
    map<string, string> machine;
    optional<Frontier> frontier;
    queue<string> out;  // the pages that are out, the longest first
    for (int i = 1; i < q; i++) {
        string word, name;
        cin >> word;
        if (word == "host") {
            cin >> name;
            cin >> machine[name];
            continue;
        }
        if (!frontier) frontier.emplace(gap, deep, limit, machine);
        if (word == "add") {
            int priority, depth;
            cin >> name >> priority >> depth;
            cout << frontier->add(name, priority, depth) << "\n";
            continue;
        }
        int now;
        cin >> now;
        if (word == "take") {
            optional<string> url = frontier->take(now);
            if (url) out.push(*url);
            cout << url.value_or("-") << "\n";
        } else if (!out.empty()) {
            frontier->done(now, out.front(), word == "ok");
            out.pop();
        }
    }
}
