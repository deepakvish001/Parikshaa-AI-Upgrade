import sys

# Bug: one shared stack for both kinds. popn can pop a name and popw can pop an amount.
lines = sys.stdin.buffer.read().split(b"\n")
q = int(lines[0])
stack = []
out = []
for i in range(1, q + 1):
    parts = lines[i].split()
    op = parts[0]
    if op == b"pushn":
        stack.append(("n", parts[1].decode()))
    elif op == b"pushw":
        stack.append(("w", parts[1].decode()))
    elif op == b"popn" or op == b"popw":
        out.append(stack.pop()[1] if stack else "EMPTY")
    else:
        n = sum(1 for kind, _ in stack if kind == "n")
        out.append(f"{n} {len(stack) - n}")
sys.stdout.write("\n".join(out) + "\n")
