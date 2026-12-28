import sys

head = open(sys.argv[1]).readline().split()
classes, m = int(head[0]), int(head[4])
given = open(sys.argv[2]).read().split()
right = open(sys.argv[3]).read().split()
if len(given) != m:
    print("expected %d digits, got %d" % (m, len(given)))
    sys.exit(1)
if any(g not in [str(k) for k in range(classes)] for g in given):
    print("every answer must be a whole number from 0 to %d" % (classes - 1))
    sys.exit(1)
hits = sum(g == r for g, r in zip(given, right))
if 100 * hits < 80 * m:
    print("%d of %d digits agree, below 80 percent" % (hits, m))
    sys.exit(1)
