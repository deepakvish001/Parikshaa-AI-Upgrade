import sys
words = sys.stdin.read().split()
first = words[0]
second = words[1]
sys.stdout.write(' '.join([first, second, first]) + chr(10))
sys.stdout.write('-'.join([first, second]) + chr(10))
