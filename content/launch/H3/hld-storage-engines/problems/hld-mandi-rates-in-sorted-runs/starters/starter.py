class RateStore:
    def __init__(self, limit, disk):
        # TODO: the memory table, and what you keep about each run
        pass

    def put(self, crop, rate):
        pass

    def get(self, crop):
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
