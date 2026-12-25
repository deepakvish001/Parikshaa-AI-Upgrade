import sys
coins, price = map(int, sys.stdin.read().split())
played = 0
while coins >= price:
    coins -= price
    played += 1
sys.stdout.write('Games: ' + str(played) + chr(10))
sys.stdout.write('Coins left: ' + str(coins) + chr(10))
