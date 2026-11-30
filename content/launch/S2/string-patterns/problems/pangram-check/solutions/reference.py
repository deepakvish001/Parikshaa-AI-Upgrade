import sys


def count_missing(line):
    # seen[c] says "letter c is already in the line". A capital is first turned into its small
    # letter, so A and a fill the same box. Anything that is not a letter is skipped.
    # found grows only the first time a box is filled, so a repeated letter is counted once.
    seen = [False] * 26
    found = 0
    for i in range(len(line)):
        ch = line[i]
        if "A" <= ch <= "Z":
            ch = chr(ord(ch) - ord("A") + ord("a"))
        if "a" <= ch <= "z":
            c = ord(ch) - ord("a")
            if not seen[c]:
                seen[c] = True
                found += 1  # viz: new
    return 26 - found


def main():
    line = sys.stdin.readline().rstrip("\r\n")
    missing = count_missing(line)
    answer = "YES" if missing == 0 else str(missing)
    sys.stdout.write(answer + "\n")  # viz: print


main()
