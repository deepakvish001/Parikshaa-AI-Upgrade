import sys

count = {}
out = []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    best = 0
    for i in range(n):
        w = data[1 + i].decode()
        # Anagrams have the same letters, so they sort to the same key.
        key = "".join(sorted(w))   # viz: key
        count[key] = count.get(key, 0) + 1   # viz: add
        best = max(best, count[key])
    out.append(f"{len(count)} {best}")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
