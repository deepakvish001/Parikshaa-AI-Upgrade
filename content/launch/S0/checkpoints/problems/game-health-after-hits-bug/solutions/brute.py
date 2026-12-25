import sys
health, hits, damage = map(int, sys.stdin.read().split())
for _ in range(hits):
    health = health - damage
sys.stdout.write('Health left: ' + str(health) + chr(10))
