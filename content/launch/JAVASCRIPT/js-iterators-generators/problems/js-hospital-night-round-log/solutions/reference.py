import sys


def main():
    words = sys.stdin.read().split("\n")
    n, q = map(int, words[0].split())
    beds = words[1].split()
    out = []
    at = None
    checked = 0
    state = "fresh"

    def arrive(i):
        nonlocal at, state
        if i < n:
            at = i
            out.append("bed " + beds[i])
        else:
            state = "over"
            out.append("end %d" % checked)
            out.append("done %d" % checked)

    for k in range(q):
        cmd = words[2 + k].split()
        if cmd[0] == "new":
            state, checked, at = "fresh", 0, None
        elif cmd[0] == "next":
            if state == "fresh":
                out.append("start")
                state = "paused"
                arrive(0)
            elif state == "paused":
                checked += 1
                out.append("leave " + beds[at])
                arrive(at + 1)
            else:
                out.append("done -")
        elif cmd[0] == "stop":
            if state == "paused":
                out.append("leave " + beds[at])
                out.append("end %d" % checked)
            state = "over"
            out.append("done " + cmd[1])
        else:
            word = cmd[1]
            if state == "paused":
                out.append("alarm %s %s" % (beds[at], word))
                out.append("leave " + beds[at])
                if word == "fire":
                    out.append("end %d" % checked)
                    out.append("error fire")
                    state = "over"
                else:
                    arrive(at + 1)
            else:
                state = "over"
                out.append("error " + word)
    print("\n".join(out))


main()
