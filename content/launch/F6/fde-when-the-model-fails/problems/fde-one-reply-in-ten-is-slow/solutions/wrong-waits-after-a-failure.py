import sys
import json


class Line:
    """One question: it plays the copies and keeps the clock."""

    def __init__(self, copies):
        self.copies, self.clock, self.starts, self.running, self.cancelled = copies, 0, [], {}, []

    def now(self):
        return self.clock

    def start(self):
        n = len(self.starts) + 1
        if n > 2:
            sys.exit("a third copy was started")
        self.starts.append(self.clock)
        self.running[n] = self.clock + self.copies[n - 1][0]
        return n

    def wait(self, until):
        if self.running:
            at, n = min((at, n) for n, at in self.running.items())
            if at <= until:
                del self.running[n]
                self.clock = at
                good = self.copies[n - 1][1]
                return {"copy": n, "ok": good, "text": "from copy %d" % n if good else None}
        self.clock = max(self.clock, until)
        return None

    def cancel(self, copy):
        if copy in self.running:
            del self.running[copy]
            self.cancelled.append(copy)


class Hedger:
    def __init__(self, after, share):
        self.after, self.share = after, share
        self.asked = self.second = 0

    def ask(self, line, deadline, writes):
        self.asked += 1
        may = not writes and 100 * (self.second + 1) <= self.share * self.asked
        running = {line.start()}
        while running:
            reply = line.wait(min(self.after, deadline) if may else deadline)
            if reply:
                running.discard(reply["copy"])
                if reply["ok"]:
                    for copy in running:
                        line.cancel(copy)
                    return reply["text"]
                if may:
                    line.wait(min(self.after, deadline))
            if may and line.now() < deadline:
                running.add(line.start())
                self.second += 1
                may = False
            elif not reply:
                break
        for copy in sorted(running):
            line.cancel(copy)
        return None


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        hedger, out = Hedger(case["after"], case["share"]), []
        for q in case["questions"]:
            line = Line(q["copies"])
            text = hedger.ask(line, q["deadline"], q["writes"])
            out.append({"text": text, "at": line.now(), "starts": line.starts, "cancelled": line.cancelled})
        print(json.dumps(out, sort_keys=True))


main()
