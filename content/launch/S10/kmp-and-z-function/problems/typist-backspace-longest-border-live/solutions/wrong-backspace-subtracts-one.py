import sys


def meter_readings(keys):
    # Return one reading for every key.
    q = len(keys)
    pi = [0] * (q + 1)
    rows = [None] * (q + 1)
    size = 0
    out = []
    for ch in keys:
        if ch == "<":
            if size > 0:
                size -= 1
        else:
            c = ord(ch) - 97
            row = rows[pi[size]][:] if size > 0 else [0] * 26
            pi[size + 1] = row[c]
            row[c] = size + 1
            rows[size] = row
            size += 1
        if ch == "<":
            out.append(max(out[-1] - 1, 0) if out else 0)
        else:
            out.append(pi[size])
    return out


def main():
    keys = sys.stdin.read().split()[0]
    print(*meter_readings(keys))


main()
