import sys

# Runs Floyd correctly from slip n + 1, but then returns a[slow], the number written ON the entry slip,
# instead of slow, the entry slip's own number (which is the number two slips point to).
data = sys.stdin.buffer.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    pos += 1
    a = [0] + [int(x) for x in data[pos:pos + n + 1]]
    pos += n + 1
    slow = fast = n + 1
    while True:
        slow = a[slow]
        fast = a[a[fast]]
        if slow == fast:
            break
    slow = n + 1
    while slow != fast:
        slow = a[slow]
        fast = a[fast]
    out.append(str(a[slow]))
print("\n".join(out))
