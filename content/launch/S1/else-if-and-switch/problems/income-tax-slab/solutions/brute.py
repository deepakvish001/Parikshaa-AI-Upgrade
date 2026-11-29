# Works slab by slab, the way you would on paper: how many rupees of x fall inside each slab,
# the tax of that part (rounded down), and the sum of the parts.
import sys

x = int(sys.stdin.read().split()[0])
part2 = max(0, min(x, 700000) - 300000)
part3 = max(0, min(x, 1000000) - 700000)
part4 = max(0, x - 1000000)
print(part2 * 5 // 100 + part3 * 10 // 100 + part4 * 20 // 100)
