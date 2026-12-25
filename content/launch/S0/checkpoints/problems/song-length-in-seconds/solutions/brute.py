import sys
m, s = map(int, sys.stdin.read().split())
whole = s
for _ in range(m):
    whole += 60
sys.stdout.write(' '.join([str(m), 'min', str(s), 'sec', '=', str(whole), 'sec']) + chr(10))
