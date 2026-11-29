import sys

out = []


class Counter:
    total = 0                 # class-level: one value shared by every Counter

    def __init__(self):
        self.sold = 0         # instance-level: one value per Counter

    def inc(self):
        self.sold += 1
        Counter.total += 1    # not self.total += 1: that would make a new per-object field

    def get(self):
        return self.sold

    @staticmethod
    def get_total():
        return Counter.total


def main():
    data = sys.stdin.buffer.read().split()
    k, q = int(data[0]), int(data[1])
    counters = [Counter() for _ in range(k + 1)]   # a new object for every slot; index 0 is unused
    pos = 2
    for _ in range(q):
        op = data[pos]
        if op == b"inc":
            i = int(data[pos + 1])
            pos += 2
            c = counters[i]
            c.inc()
            mine, total = c.get(), Counter.get_total()   # viz: inc
        elif op == b"get":
            i = int(data[pos + 1])
            pos += 2
            out.append(counters[i].get())                # viz: get
        else:
            pos += 1
            out.append(Counter.get_total())              # viz: total
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
