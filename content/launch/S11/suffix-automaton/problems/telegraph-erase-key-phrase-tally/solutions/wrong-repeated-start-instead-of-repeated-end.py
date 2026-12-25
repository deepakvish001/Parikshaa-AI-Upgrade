import sys


keys = sys.stdin.read().split()[0]
message, fail, counts = [], [], [0]
for ch in keys:
    if ch == "<":
        if message:
            message.pop()
            fail.pop()
            counts.pop()
    else:
        k = fail[-1] if fail else 0
        while k and message[k] != ch:
            k = fail[k - 1]
        if message and message[k] == ch:
            k += 1
        message.append(ch)
        fail.append(k)
        counts.append(counts[-1] + len(message) - k)
    print(counts[-1])
