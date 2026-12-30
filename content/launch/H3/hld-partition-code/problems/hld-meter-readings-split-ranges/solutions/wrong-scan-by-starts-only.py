from bisect import bisect_left, bisect_right


class Ranges:
    def __init__(self, limit):
        self.limit = limit
        self.starts, self.numbers, self.meters = [0], [1], [[]]

    def index(self, meter):
        """The place, from the left, of the partition that covers this number."""
        return bisect_right(self.starts, meter) - 1

    def add(self, meter):
        i = self.index(meter)
        meters = self.meters[i]
        j = bisect_left(meters, meter)
        if j < len(meters) and meters[j] == meter:
            return None
        meters.insert(j, meter)
        if len(meters) <= self.limit:
            return None
        middle = len(meters) // 2
        new = len(self.numbers) + 1
        self.meters[i] = meters[:middle]
        self.meters.insert(i + 1, meters[middle:])
        self.starts.insert(i + 1, meters[middle])
        self.numbers.insert(i + 1, new)
        return self.numbers[i], new, meters[middle]

    def find(self, meter):
        return self.numbers[self.index(meter)]

    def scan(self, low, high):
        return self.numbers[bisect_left(self.starts, low):self.index(high) + 1]


# ---- The program around your class. ----
def main():
    q = int(input())
    ranges = Ranges(int(input()))
    for _ in range(q - 1):
        word = input().split()
        numbers = [int(x) for x in word[1:]]
        if word[0] == "add":
            split = ranges.add(numbers[0])
            if split is not None:
                print("split", *split)
        elif word[0] == "find":
            print(numbers[0], ranges.find(numbers[0]))
        else:
            print("scan", *ranges.scan(*numbers))


main()
