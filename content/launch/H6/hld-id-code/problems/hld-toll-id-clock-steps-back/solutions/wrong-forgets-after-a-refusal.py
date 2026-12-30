class TollIds:
    def __init__(self, epoch, booth_bits, seq_bits, booth, slip):
        self.epoch, self.booth, self.slip = epoch, booth, slip
        self.booth_bits, self.seq_bits = booth_bits, seq_bits
        self.last, self.seq = None, 0

    def make(self, now):
        if self.last is None or now > self.last:
            time, seq = now, 0
        elif self.last - now > self.slip:
            wait = self.last - now
            self.last, self.seq = now, -1
            return -wait
        else:
            time, seq = self.last, self.seq + 1
            if seq == 1 << self.seq_bits:
                return -(self.last + 1 - now)
        self.last, self.seq = time, seq
        high = (time - self.epoch) << self.booth_bits | self.booth
        return high << self.seq_bits | seq


# ---- The program around your class. ----
def main():
    q = int(input())
    epoch, booth_bits, seq_bits, slip = [int(x) for x in input().split()]
    booths = {}
    for _ in range(q - 1):
        booth, now = [int(x) for x in input().split()]
        if booth not in booths:
            booths[booth] = TollIds(epoch, booth_bits, seq_bits, booth, slip)
        answer = booths[booth].make(now)
        print(answer if answer >= 0 else f"wait {-answer}")


main()
