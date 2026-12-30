#include <bits/stdc++.h>
using namespace std;

// One step: kind "work" has need, kind "call" has name.
struct Step {
    string kind;
    int need;
    string name;
};

struct World;

// One server. Its methods are written out below your function.
class Server {
    World& world;
    int clock, lag;

public:
    const int hop;
    const vector<Step> steps;

    Server(World& world, int clock, int lag, vector<Step> steps);
    int now() const;
    void work(int need);
    bool call(const string& name, int given);
};

// True when all steps were finished in time.
bool handle(Server& server, int left) {
    int start = server.now();
    for (const Step& step : server.steps) {
        int rest = left - (server.now() - start);
        if (step.kind == "work") {
            if (step.need > rest) return false;
            server.work(step.need);
        } else {
            int given = rest - 2 * server.hop;
            if (given < 1 || !server.call(step.name, given)) return false;
        }
    }
    return server.now() - start <= left;
}

// ---- The program around your function. ----
struct World {
    int hop;
    int time = 0;
    map<string, Server> servers;
    vector<string> seen;
};

Server::Server(World& world, int clock, int lag, vector<Step> steps) : world(world), clock(clock), lag(lag), hop(world.hop), steps(steps) {}

int Server::now() const {
    return world.time + clock;
}

void Server::work(int need) {
    world.time += need + lag;
}

bool Server::call(const string& name, int given) {
    world.time += hop;
    world.seen.push_back(name + ":" + to_string(given));
    bool answer = handle(world.servers.at(name), given);
    world.time += hop;
    return answer;
}

int main() {
    int q;
    World world;
    cin >> q >> world.hop;
    for (int i = 1; i < q; i++) {
        string kind, name;
        cin >> kind;
        if (kind == "server") {
            int clock, lag;
            cin >> name >> clock >> lag;
            string line, word;
            getline(cin, line);
            istringstream words(line);
            vector<Step> steps;
            while (words >> word) steps.push_back(isdigit(word[0]) ? Step{"work", stoi(word), ""} : Step{"call", 0, word});
            world.servers.emplace(name, Server(world, clock, lag, steps));
        } else {
            int left, begin = world.time;
            cin >> left >> name;
            world.seen = {name + ":" + to_string(left)};
            bool answer = handle(world.servers.at(name), left);
            cout << (answer ? "ok " : "late ") << world.time - begin;
            for (const string& reached : world.seen) cout << " " << reached;
            cout << "\n";
        }
    }
}
