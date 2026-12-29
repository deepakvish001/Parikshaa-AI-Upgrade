from collections import defaultdict


class Clicks:
    def __init__(self, wait, keep):
        # TODO: what is true now, and what the office was told
        pass

    def click(self, now, id, phone, ad, at):
        return True

    def fraud(self, phone, start, end):
        pass

    def live(self, ad, minute):
        return 0

    def close(self, now):
        return []

    def bill(self, ad, first, last):
        return 0


# ---- The program around your class. ----
def main():
    q = int(input())
    clicks = Clicks(*[int(x) for x in input().split()])
    for _ in range(q - 1):
        what, *w = input().split()
        if what == "click":
            good = clicks.click(int(w[0]), w[1], w[2], w[3], int(w[4]))
            print("counted" if good else "skipped")
        elif what == "fraud":
            clicks.fraud(w[0], int(w[1]), int(w[2]))
        elif what == "live":
            print(clicks.live(w[0], int(w[1])))
        elif what == "close":
            lines = clicks.close(int(w[0]))
            print("sent", " ".join(f"{m}/{ad}={count}" for m, ad, count in lines) or "nothing")
        else:
            print(clicks.bill(w[0], int(w[1]), int(w[2])))


main()
