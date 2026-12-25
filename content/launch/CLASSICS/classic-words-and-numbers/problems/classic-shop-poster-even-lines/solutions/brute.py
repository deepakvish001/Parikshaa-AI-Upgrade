import sys


def main():
    data = sys.stdin.read().split()
    n, width, words = int(data[0]), int(data[1]), data[2:]
    at = 0
    while at < n:
        end = at + 1
        while end < n and len(".".join(words[at:end + 1])) <= width:
            end += 1
        line = words[at:end]
        if end == n or len(line) == 1:
            print(".".join(line).ljust(width, "."))
        else:
            gaps = [""] * (len(line) - 1)
            letters = sum(map(len, line))
            for k in range(width - letters):
                gaps[k % len(gaps)] += "."
            print("".join(w + g for w, g in zip(line, gaps)) + line[-1])
        at = end


main()
