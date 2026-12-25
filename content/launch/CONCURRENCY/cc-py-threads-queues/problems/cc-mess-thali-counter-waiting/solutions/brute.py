import sys

words = sys.stdin.read().split()
left = 0
sleeping = []
student = 0
for i in range(int(words[0])):
    kind = words[1 + 2 * i]
    k = int(words[2 + 2 * i])
    served = []
    if kind == "A":
        left += k
        rest = []
        for who, need in sleeping:
            if need <= left:
                left -= need
                served.append(who)
            else:
                rest.append((who, need))
        sleeping = rest
    else:
        student += 1
        if k <= left:
            left -= k
            served.append(student)
        else:
            sleeping.append((student, k))
    print(" ".join(str(v) for v in [left] + served))
