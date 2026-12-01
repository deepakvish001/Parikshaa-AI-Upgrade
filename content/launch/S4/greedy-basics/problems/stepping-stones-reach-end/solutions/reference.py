import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    # Stones are 1-based; stone i lets you jump up to a[i - 1] stones forward.
    # reach = the farthest stone we know we can stand on. Every stone up to reach is reachable too.
    reach = 1  # viz: start
    i = 1
    # Only a stone we can stand on (i <= reach) may push reach further. Stop once the last stone is in reach.
    while i <= reach and reach < n:
        far = i + a[i - 1]  # viz: look
        if far > reach:
            reach = far  # viz: grow
        i += 1
    if reach >= n:
        sys.stdout.write("YES\n")
    else:
        sys.stdout.write(f"{reach}\n")


main()
