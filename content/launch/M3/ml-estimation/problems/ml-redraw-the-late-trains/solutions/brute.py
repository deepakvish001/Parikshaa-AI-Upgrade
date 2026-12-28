import sys


M32, M64, M128 = 2 ** 32 - 1, 2 ** 64 - 1, 2 ** 128 - 1
STEP = 0x2360ED051FC65DA44385DF649FCCF645


class Stream:
    """The 32-bit numbers of numpy's default generator for a small whole seed."""

    def __init__(self, seed):
        self.k = 0x43B0D7E5
        pool = [self.stir(x) for x in (seed, 0, 0, 0)]
        for a in range(4):
            for c in range(4):
                if a != c:
                    v = (0xCA01F9DD * pool[c] - 0x4973F715 * self.stir(pool[a])) & M32
                    pool[c] = v ^ (v >> 16)
        k, words = 0x8B51F9DD, []
        for i in range(8):
            v = pool[i % 4] ^ k
            k = k * 0x58F38DED & M32
            v = v * k & M32
            words.append(v ^ (v >> 16))
        w = [words[i] | words[i + 1] << 32 for i in range(0, 8, 2)]
        self.add = ((w[2] << 64 | w[3]) << 1 | 1) & M128
        self.state = ((self.add + (w[0] << 64 | w[1])) * STEP + self.add) & M128
        self.kept = None

    def stir(self, v):
        v ^= self.k
        self.k = self.k * 0x931E8875 & M32
        v = v * self.k & M32
        return v ^ (v >> 16)

    def word(self):
        if self.kept is not None:
            v, self.kept = self.kept, None
            return v
        self.state = (self.state * STEP + self.add) & M128
        v = (self.state >> 64 ^ self.state) & M64
        turn = self.state >> 122
        v = (v >> turn | v << (64 - turn)) & M64
        self.kept = v >> 32
        return v & M32

    def below(self, n):
        if n == 1:
            return 0
        while True:
            v = self.word() * n
            if v & M32 >= 2 ** 32 % n:
                return v >> 32


def middle(row):
    row = sorted(row)
    n = len(row)
    return (row[(n - 1) // 2] + row[n // 2]) / 2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b, seed, level = (int(x) for x in data[at:at + 4])
        at += 4
        late = [float(x) for x in data[at:at + n]]
        at += n
        stream = Stream(seed)
        found = sorted(middle([late[stream.below(n)] for _ in range(n)]) for _ in range(b))
        mean = sum(found) / b
        sd = (sum((x - mean) ** 2 for x in found) / (b - 1)) ** 0.5
        ends = []
        for top in (100 - level, 100 + level):
            whole, rest = divmod(top * (b - 1), 200)
            right = found[min(whole + 1, b - 1)]
            ends.append(found[whole] + (right - found[whole]) * rest / 200)
        print("%.6f %.6f %.6f %.6f" % (middle(late), sd, ends[0], ends[1]))


main()
