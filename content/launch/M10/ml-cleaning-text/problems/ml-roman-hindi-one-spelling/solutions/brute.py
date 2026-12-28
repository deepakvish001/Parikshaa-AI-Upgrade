import sys


def runs(word):
    out = []
    for c in word:
        if out and out[-1][0] == c:
            out[-1] += c
        else:
            out.append(c)
    return out


def key_of(word):
    a = ""
    for r in runs(word):
        if len(r) > 1 and r[0] == "e":
            a += "i"
        elif len(r) > 1 and r[0] == "o":
            a += "u"
        else:
            a += r
    b, i = "", 0
    while i < len(a):
        if a[i:i + 2] == "ph":
            b += "f"
            i += 2
            continue
        b += {"w": "v", "z": "j"}.get(a[i], a[i])
        i += 1
    c, before = "", ""
    for r in runs(b):
        if not (r[0] == "h" and before in list("bcdgjkt")):
            c += r
        before = r[0]
    d = "".join(r[0] for r in runs(c))
    if len(d) >= 4 and d[-1] == "n" and d[-2] in "aeiou":
        d = d[:-1]
    return d


def main():
    lines = sys.stdin.read().split("\n")
    for case in range(int(lines[0])):
        words = lines[2 + 3 * case].split()
        keep = lines[3 + 3 * case].split()[1:]
        keys = [key_of(w) for w in words]
        new = []
        for i in range(len(words)):
            if words[i] in keep:
                new.append(words[i])
                continue
            times = {}
            for j in range(len(words)):
                if keys[j] == keys[i] and words[j] not in keep:
                    times[words[j]] = times.get(words[j], 0) + 1
            best = words[i]
            for w in times:
                if times[w] > times[best]:
                    best = w
                elif times[w] == times[best] and (len(w) < len(best) or len(w) == len(best) and w < best):
                    best = w
            new.append(best)
        print(sum(1 for x, y in zip(words, new) if x != y), len(set(new)))
        print(*new)


main()
