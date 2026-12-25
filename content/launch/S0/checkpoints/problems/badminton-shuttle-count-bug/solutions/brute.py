import sys
tubes, each, loose = map(int, sys.stdin.read().split())
shuttles = loose
for _ in range(tubes):
    shuttles = shuttles + each
sys.stdout.write('Shuttles: ' + str(shuttles) + chr(10))
