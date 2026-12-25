import sys


def main():
    lines = sys.stdin.read().split("\n")
    rate_now, q = map(int, lines[0].split())
    taken = 0
    out = []
    for line in lines[1:q + 1]:
        parts = line.split()
        if parts[0] == "board":
            rate_now = int(parts[1])
            continue
        weight = int(parts[1])
        rate = rate_now if parts[2] == "-" else int(parts[2])
        fee = weight * rate if parts[3] == "-" else int(parts[3])
        if parts[4] == "-":
            taken += 1
            token = 100 + taken
        else:
            token = int(parts[4])
        out.append(f"{weight} {rate} {fee} {token}")
    out.append(f"tokens {taken}")
    print("\n".join(out))


main()
