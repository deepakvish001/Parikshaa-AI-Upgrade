import sys


class RotiPlate:
    # val[i]: ghee the roti at height i got when it was put down (0 is the bottom).
    # add[i]: ghee still owed to every roti at heights 0..i (a lazy note, passed down on serve).
    def __init__(self):
        self.val = []
        self.add = []

    def push(self, x, c):
        # c rotis with x grams each go on top.
        self.val.extend([x] * c)
        self.add.extend([0] * c)

    # Ignores a pour that reaches deeper than the plate, instead of pouring on every roti.
    def pour(self, k, v):
        # The bottom min(k, size) rotis get v more: one note at the highest of them.
        add = self.add
        idx = k - 1
        if idx < len(add):
            add[idx] += v

    def serve(self):
        if not self.val:
            return -1
        add = self.add
        t = len(add) - 1
        ans = self.val[t] + add[t]
        if t > 0:
            add[t - 1] += add[t]  # the note also covers every roti below
        add.pop()
        self.val.pop()
        return ans


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    plate = RotiPlate()
    out = []
    pos = 1
    for _ in range(q):
        op = data[pos]
        if op == b"1":
            plate.push(int(data[pos + 1]), int(data[pos + 2]))
            pos += 3
        elif op == b"2":
            out.append(plate.serve())
            pos += 1
        else:
            plate.pour(int(data[pos + 1]), int(data[pos + 2]))
            pos += 3
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
