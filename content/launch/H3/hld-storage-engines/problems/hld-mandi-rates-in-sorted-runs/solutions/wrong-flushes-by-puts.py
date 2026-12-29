class RateStore:
    def __init__(self, limit, disk):
        self.limit, self.disk = limit, disk
        self.table = {}
        self.ends = []

    def put(self, crop, rate):
        self.table[crop] = rate
        self.puts = getattr(self, "puts", 0) + 1
        if self.puts % self.limit == 0:
            pairs = sorted(self.table.items())
            self.disk.write(pairs)
            self.ends.append((pairs[0][0], pairs[-1][0]))
            self.table = {}

    def get(self, crop):
        if crop in self.table:
            return self.table[crop]
        for run in range(len(self.ends) - 1, -1, -1):
            first, last = self.ends[run]
            if first <= crop <= last:
                rate = self.disk.look(run, crop)
                if rate is not None:
                    return rate
        return None


# ---- The disk and the program around your class. ----
class Disk:
    def __init__(self):
        self.runs, self.looks = [], 0

    def write(self, pairs):
        crops = [crop for crop, rate in pairs]
        if crops != sorted(set(crops)):
            print("run not sorted")
        self.runs.append(dict(pairs))

    def look(self, run, crop):
        self.looks += 1
        return self.runs[run].get(crop)


def main():
    q = int(input())
    disk = Disk()
    store = RateStore(int(input()), disk)
    for _ in range(q - 1):
        words = input().split()
        if words[0] == "put":
            store.put(words[1], int(words[2]))
        else:
            disk.looks = 0
            rate = store.get(words[1])
            print("none" if rate is None else rate, disk.looks)


main()
