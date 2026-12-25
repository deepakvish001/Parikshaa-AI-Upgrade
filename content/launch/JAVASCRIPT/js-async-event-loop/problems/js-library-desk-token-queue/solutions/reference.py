import sys
from collections import deque


def main():
    lines = sys.stdin.read().split("\n")
    m, s = map(int, lines[0].split())
    tasks = [lines[i].split() for i in range(1, m + 1)]
    script = [lines[i].split() for i in range(m + 1, m + 1 + s)]
    micro, timers, out = deque(), deque(), []
    urgent, normal = deque(), deque()
    busy = [False]

    def say(text):
        return lambda: out.append(text)

    def add(i):
        (urgent if tasks[i - 1][0] == "1" else normal).append(i)
        if not busy[0]:
            busy[0] = True
            micro.append(start)

    def start():
        i = urgent.popleft() if urgent else normal.popleft()
        out.append(f"start T{i}")
        steps = [x for x in tasks[i - 1][1:] if x != "-"]
        run(i, steps, 0)

    def run(i, steps, at):
        while at < len(steps):
            step = steps[at]
            at += 1
            if step == "m":
                micro.append(say(f"micro T{i}"))
            elif step == "t":
                timers.append(say(f"timer T{i}"))
            elif step == "w":
                def resume(at=at):
                    def woke():
                        out.append(f"back T{i}")
                        run(i, steps, at)
                    micro.append(woke)
                timers.append(resume)
                return
            elif step[0] == "a":
                add(int(step[1:]))
        failed = bool(steps) and steps[-1] == "f"
        out.append(f"end T{i}")

        def finish():
            if urgent or normal:
                timers.append(start)
            else:
                busy[0] = False
            micro.append(say(f"{'fail' if failed else 'done'} T{i}"))

        micro.append(finish)

    for word, x in script:
        if word == "log":
            out.append(x)
        elif word == "micro":
            micro.append(say(x))
        elif word == "timer":
            timers.append(say(x))
        elif word == "add":
            add(int(x))
        else:
            timers.append(lambda j=int(x): add(j))
    while micro or timers:
        if micro:
            micro.popleft()()
        else:
            timers.popleft()()
    print("\n".join(out))


main()
