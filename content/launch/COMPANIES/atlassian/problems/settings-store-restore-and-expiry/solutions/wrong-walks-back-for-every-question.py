import sys


def main():
    lines = sys.stdin.read().split("\n")
    q = int(lines[0])
    cmd = [None] + [lines[i].split() for i in range(1, q + 1)]
    parent = [0] * (q + 1)
    for i in range(1, q + 1):
        parent[i] = int(cmd[i][1]) if cmd[i][0] == "RESTORE" else i - 1
        if cmd[i][0] not in ("GET", "COUNT"):
            continue
        seen = {}
        state = i
        while state > 0:
            c = cmd[state]
            if c[0] == "SET" and c[1] not in seen:
                seen[c[1]] = (c[2], state + int(c[3]))
                if cmd[i][0] == "GET" and c[1] == cmd[i][1]:
                    break
            state = parent[state]
        if cmd[i][0] == "GET":
            hit = seen.get(cmd[i][1])
            print(hit[0] if hit and hit[1] > i else "NONE")
        else:
            print(sum(1 for value, end in seen.values() if end > i))


main()
