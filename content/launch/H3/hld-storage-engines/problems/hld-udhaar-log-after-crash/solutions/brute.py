log, new = [], False
for _ in range(int(input())):
    words = input().split()
    if words[0] in ("add", "done"):
        log.append(words)
        new = True
    elif words[0] == "crash":
        if new:
            text = " ".join(log[-1])
            if len(str(len(text))) + 1 + len(text) > int(words[1]):
                log.pop()
        new = False
        print("restart", len(log))
    else:
        complete = {r[1] for r in log if r[0] == "done"}
        print(sum(int(r[3]) for r in log if r[0] == "add" and r[1] in complete and r[2] == words[1]))
