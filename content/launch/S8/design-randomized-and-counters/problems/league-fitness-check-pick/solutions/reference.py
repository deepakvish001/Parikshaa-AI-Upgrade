import sys


class CheckPool:
    def __init__(self):
        self.row = []
        self.place = {}

    def join(self, pid):
        row = self.row
        done = 0
        if pid not in self.place:
            self.place[pid] = len(row)
            row.append(pid)
            done = 1
        return done  # viz: join

    def leave(self, pid):
        row = self.row
        place = self.place
        done = 0
        if pid in place:
            p = place[pid]
            last = row[-1]
            row[p] = last
            place[last] = p
            row.pop()
            del place[pid]
            done = 1
        return done  # viz: leave

    def pick(self, r):
        row = self.row
        chosen = row[r % len(row)] if row else -1
        return chosen  # viz: pick


def main():
    data = iter(sys.stdin.read().split())
    pool = CheckPool()
    out = []
    for _ in range(int(next(data))):
        kind = next(data)
        x = int(next(data))
        if kind == "J":
            out.append(pool.join(x))
        elif kind == "L":
            out.append(pool.leave(x))
        else:
            out.append(pool.pick(x))
    print("\n".join(map(str, out)))


main()
