import sys


class DutyList:
    def __init__(self, names, k):
        self.names = names
        self.k = k
        self.idx = list(range(k))
        self.done = False
        self.total = sum(1 for m in range(1 << len(names)) if bin(m).count("1") == k)

    def has_next(self):
        return not self.done

    def next_team(self):
        if self.done:
            return "-"
        idx, n, k = self.idx, len(self.names), self.k
        team = "".join(self.names[i] for i in idx)  # viz: team
        i = k - 1
        while i >= 0 and idx[i] == n - k + i:
            i -= 1
        if i < 0:
            self.done = True
        else:
            idx[i] += 1  # viz: move
            for j in range(i + 1, k):
                idx[j] = idx[j - 1] + 1
        return team


def main():
    names = sys.stdin.readline().strip()
    k = int(sys.stdin.readline())
    calls = sys.stdin.readline().strip()
    duty = DutyList(names, k)
    out = []
    for call in calls:
        if call == "H":
            out.append("yes" if duty.has_next() else "no")
        else:
            out.append(duty.next_team())
    print("\n".join(out))


main()
