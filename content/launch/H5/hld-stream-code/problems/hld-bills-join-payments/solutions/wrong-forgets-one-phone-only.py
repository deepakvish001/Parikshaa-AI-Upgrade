import heapq


class Matcher:
    def __init__(self, before, after, late):
        self.before, self.after, self.late = before, after, late
        self.mark = float("-inf")
        self.kept = {}
        self.leaving = []
        self.arrived = 0

    def add(self, kind, time, phone, name):
        if time < self.mark:
            return None
        self.mark = max(self.mark, time - self.late)
        again = []
        while self.leaving and self.leaving[0][0] < self.mark:
            item = heapq.heappop(self.leaving)
            if item[2][1] == phone:
                self.kept[item[2]].remove(item[3])
            else:
                again.append(item)
        for item in again:
            heapq.heappush(self.leaving, item)
        if kind == "bill":
            other, low, high = "pay", time - self.before, time + self.after
            useful_until = time + self.after
        else:
            other, low, high = "bill", time - self.after, time + self.before
            useful_until = time + self.before
        partners = sorted(e for e in self.kept.get((other, phone), []) if low <= e[0] <= high)

        self.arrived += 1
        event = (time, self.arrived, name)
        self.kept.setdefault((kind, phone), []).append(event)
        heapq.heappush(self.leaving, (useful_until, self.arrived, (kind, phone), event))
        return [e[2] for e in partners]

    def forget(self):
        while self.leaving and self.leaving[0][0] < self.mark:
            _, _, place, event = heapq.heappop(self.leaving)
            self.kept[place].remove(event)
            if not self.kept[place]:
                del self.kept[place]

    def held(self):
        return len(self.leaving)


# ---- The program around your class. ----
def main():
    q = int(input())
    matcher = Matcher(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        kind, time, phone, name = input().split()
        partners = matcher.add(kind, int(time), phone, name)
        if partners is None:
            print(name, "late")
        else:
            print(name, "pairs", " ".join(partners) or "-", "held", matcher.held())


main()
