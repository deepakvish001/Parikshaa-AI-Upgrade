from collections import defaultdict


class Clicks:
    def __init__(self, wait, keep):
        self.wait, self.keep = wait, keep
        self.ids = set()                    # every id that was ever counted
        self.by_phone = defaultdict(list)   # phone -> its counted clicks as (at, ad)
        self.spans = defaultdict(list)      # phone -> its fake spans
        self.count = defaultdict(int)       # (minute, ad) -> what is true now
        self.sent = {}                      # (minute, ad) -> what the office was last told
        self.changed = set()                # places touched since they were last looked at

    def move(self, at, ad, step):
        """Every change of a count goes through here, so none is missed by the next close."""
        place = (at // 60, ad)
        self.count[place] += step
        self.changed.add(place)

    def click(self, now, id, phone, ad, at):
        if id in self.ids or now - at > self.keep:
            return False
        if any(start <= at <= end for start, end in self.spans[phone]):
            return False
        self.ids.add(id)
        self.by_phone[phone].append((at, ad))
        self.move(at, ad, 1)
        return True

    def fraud(self, phone, start, end):
        self.spans[phone].append((start, end))
        honest = []
        for at, ad in self.by_phone[phone]:
            if start <= at <= end:
                self.move(at, ad, -1)
            else:
                honest.append((at, ad))
        self.by_phone[phone] = honest

    def live(self, ad, minute):
        return self.count.get((minute, ad), 0)

    def close(self, now):
        lines = []
        for place in sorted(self.changed):
            minute, ad = place
            if now < 60 * (minute + 1) + self.wait:
                continue
            self.changed.remove(place)
            if place not in self.sent and self.count[place] != 0:
                self.sent[place] = self.count[place]
                lines.append((minute, ad, self.count[place]))
        return lines

    def bill(self, ad, first, last):
        return sum(self.sent.get((minute, ad), 0) for minute in range(first, last + 1))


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
