import sys


def longest_run(w):
    # i is where the current run starts; j moves while w[j] is the same letter.
    # When j stops, the run is w[i..j-1] with length j - i, and the next run starts at j.
    # Every run, the last one too, is measured inside the loop. Strict > keeps the first run on a tie.
    n = len(w)
    best_ch = w[0]
    best_len = 0
    i = 0
    while i < n:
        j = i
        while j < n and w[j] == w[i]:
            j += 1
        length = j - i  # viz: run
        if length > best_len:
            best_len = length
            best_ch = w[i]
        i = j
    return best_ch + " " + str(best_len)


def main():
    data = sys.stdin.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        w = data[1 + k]
        answer = longest_run(w)
        out.append(answer)  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
