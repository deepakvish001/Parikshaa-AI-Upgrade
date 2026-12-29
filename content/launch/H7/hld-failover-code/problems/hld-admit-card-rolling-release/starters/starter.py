import json


def release(fleet, servers, size, extra, least):
    # TODO: measure, install batch by batch, check the gate, roll back when needed
    return "released"


# ---- The program around your function. ----
class Fleet:
    def __init__(self, case):
        self.case, self.log, self.calls = case, [], 0

    def install(self, server, version):
        if version == "old":
            self.log.append("-" + server)
            return True
        works = int(server[1:]) not in self.case["fails"]
        self.log.append(("+" if works else "!") + server)
        return works

    def measure(self, names):
        names = list(names)
        self.log.append("?" + str(len(names)))
        runs = self.case["runs"]
        run = runs[min(self.calls, len(runs) - 1)]
        self.calls += 1
        rows = [run[int(name[1:]) - 1] for name in names]
        return [(row[0] == 1, row[1], row[2]) for row in rows]


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        fleet = Fleet(case)
        servers = [f"s{k + 1}" for k in range(case["servers"])]
        result = release(fleet, servers, case["size"], case["extra"], case["least"])
        print(*fleet.log, "=", result)


main()
