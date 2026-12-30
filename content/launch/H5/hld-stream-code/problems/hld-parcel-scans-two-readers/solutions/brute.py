q = int(input())
parts = int(input())
scans, read, saved = [], {}, {}
for _ in range(q - 1):
    w = input().split()
    if w[0] == "add":
        part = sum(ord(c) for c in w[1]) % parts
        offset = len([1 for p, _ in scans if p == part])
        scans.append((part, w[2]))
        print(part, offset)
    elif w[0] == "join":
        done = set(range(len(scans))) if w[2] == "new" else set()
        read[w[1]], saved[w[1]] = done, set(done)
    elif w[0] == "read":
        got = [i for i, (p, _) in enumerate(scans) if p == int(w[2]) and i not in read[w[1]]][:int(w[3])]
        read[w[1]] |= set(got)
        print(" ".join(scans[i][1] for i in got) or "-")
    elif w[0] == "commit":
        saved[w[1]] = set(read[w[1]])
    elif w[0] == "restart":
        read[w[1]] = set(saved[w[1]])
    else:
        print(len(scans) - len(saved[w[1]]))
