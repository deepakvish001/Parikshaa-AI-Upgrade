import json


class Guard:
    """Shows a reply while it is being written, but never a forbidden phrase."""

    def __init__(self, phrases):
        self.stopped = False
    def feed(self, piece):
        # TODO: return what may be shown now
        return piece
    def end(self):
        # TODO: return the rest that may be shown
        return ""


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        guard = Guard(c["phrases"])
        shown = [guard.feed(piece) for piece in c["pieces"]]
        end = guard.end()
        print(json.dumps({"shown": shown, "end": end, "stopped": guard.stopped}, sort_keys=True))


main()
