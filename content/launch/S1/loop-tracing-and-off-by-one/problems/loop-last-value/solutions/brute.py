# A more literal way: write out every value i takes inside the body as a list,
# then read the answer from the list: its length and its last item.
import sys

a, b, k = map(int, sys.stdin.read().split())
values = list(range(a, b, k))     # exactly the values a, a + k, ... that are below b
if len(values) == 0:
    print(0, "NONE")
else:
    print(len(values), values[-1])
