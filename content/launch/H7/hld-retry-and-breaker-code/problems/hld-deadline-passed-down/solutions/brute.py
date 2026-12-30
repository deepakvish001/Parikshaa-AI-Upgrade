def play(servers, hop, top, left):
    """One request on the true clock, which starts at 0. Each frame is [name, last moment, next step]."""
    clock, seen, back = 0, [f"{top}:{left}"], None
    stack = [[top, left, 0]]
    while stack:
        frame = stack[-1]
        name, end, i = frame
        lag, steps = servers[name]
        if back is not False:
            back = None
            if i == len(steps):
                back = clock <= end
            elif steps[i].isdigit():
                if clock + int(steps[i]) > end:
                    back = False
                else:
                    clock += int(steps[i]) + lag
                    frame[2] += 1
            elif clock + 2 * hop >= end:
                back = False
            else:
                clock += hop
                frame[2] += 1
                stack.append([steps[i], end - hop, 0])
                seen.append(f"{steps[i]}:{end - hop - clock}")
        if back is not None:
            stack.pop()
            if stack:
                clock += hop
    return " ".join(["ok" if back else "late", str(clock)] + seen)


q = int(input())
hop = int(input())
servers = {}
for _ in range(q - 1):
    kind, *words = input().split()
    if kind == "server":
        servers[words[0]] = (int(words[2]), words[3:])
    else:
        print(play(servers, hop, words[1], int(words[0])))
