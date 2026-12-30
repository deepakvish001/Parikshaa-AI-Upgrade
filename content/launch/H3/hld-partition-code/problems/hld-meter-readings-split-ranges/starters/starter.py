from bisect import bisect_left, bisect_right


class Ranges:
    def __init__(self, limit):
        # TODO: one partition, number 1, from 0 on
        pass

    def add(self, meter):
        return None

    def find(self, meter):
        return 0

    def scan(self, low, high):
        return []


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
