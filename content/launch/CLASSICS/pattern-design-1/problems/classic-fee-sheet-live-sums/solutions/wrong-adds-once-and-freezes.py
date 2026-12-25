import sys


class Sheet:
    def __init__(self):
        self.number = [0] * 676
        self.parts = [()] * 676

    def set_value(self, cell, v):
        i = self.spot(cell)
        self.number[i] = v
        self.parts[i] = ()

    def set_sum(self, cell, refs):
        count = {}
        for ref in refs:
            ends = ref.split(":")
            first, last = self.spot(ends[0]), self.spot(ends[-1])
            for row in range(first // 26, last // 26 + 1):
                for col in range(first % 26, last % 26 + 1):
                    j = row * 26 + col
                    count[j] = count.get(j, 0) + 1
        total = sum([times * self.get("%s%d" % (chr(65 + j % 26), j // 26 + 1)) for j, times in count.items()])
        self.set_value(cell, total)

    def get(self, cell):
        memo = {}

        def value(i):
            if not self.parts[i]:
                return self.number[i]
            if i not in memo:
                total = 0
                for j, times in self.parts[i]:
                    total += times * value(j)
                memo[i] = total  # viz: eval
            return memo[i]

        answer = value(self.spot(cell))
        return answer  # viz: read

    def spot(self, name):
        return (int(name[1:]) - 1) * 26 + ord(name[0]) - ord("A")


def main():
    lines = sys.stdin.read().split("\n")
    sheet = Sheet()
    for line in lines[1:int(lines[0]) + 1]:
        words = line.split()
        if words[0] == "set":
            sheet.set_value(words[1], int(words[2]))
        elif words[0] == "sum":
            sheet.set_sum(words[1], words[3:])
        else:
            print(sheet.get(words[1]))


main()
