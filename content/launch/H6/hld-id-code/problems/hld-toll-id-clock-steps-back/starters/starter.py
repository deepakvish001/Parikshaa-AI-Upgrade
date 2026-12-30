class TollIds:
    def __init__(self, epoch, booth_bits, seq_bits, booth, slip):
        # TODO: the settings, and what the booth remembers
        pass

    def make(self, now):
        return 0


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
