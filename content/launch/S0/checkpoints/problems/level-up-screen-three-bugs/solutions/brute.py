import sys
name, level = sys.stdin.read().split()
rows = ['Player: ' + name, 'Level: ' + level, 'Next level: ' + str(int(level) + 1)]
for row in rows:
    sys.stdout.write(row + chr(10))
