import json


class Guard:
    """Shows a reply while it is being written, but never a forbidden phrase."""

    def __init__(self, phrases):
        self.phrases = sorted(phrases, key=len, reverse=True)
        self.stopped = False
        self.held = ""
        self.before = " "

    def _stop_at_phrase(self):
        """What stands before a whole phrase at the end of the held text, or None."""
        for p in self.phrases:
            k = len(self.held) - len(p)
            if k >= 0 and self.held[k:].lower() == p and not (self.held[k - 1] if k else self.before).isalnum():
                free, self.held, self.stopped = self.held[:k], "", True
                return free
        return None

    def feed(self, piece):
        out = ""
        for c in piece:
            if self.stopped:
                break
            if not c.isalnum():
                free = self._stop_at_phrase()
                if free is not None:
                    return out + free
            self.held += c
            while self.held and (self.before.isalnum() or not any(p.startswith(self.held.lower()) for p in self.phrases)):
                self.before = self.held[0]
                out += self.before
                self.held = self.held[1:]
        return out

    def end(self):
        free = self._stop_at_phrase()
        if free is None:
            free, self.held = self.held, ""
        return free


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        guard = Guard(c["phrases"])
        shown = [guard.feed(piece) for piece in c["pieces"]]
        end = guard.end()
        print(json.dumps({"shown": shown, "end": end, "stopped": guard.stopped}, sort_keys=True))


main()
