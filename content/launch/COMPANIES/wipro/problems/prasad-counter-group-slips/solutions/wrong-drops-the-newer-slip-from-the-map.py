from collections import deque
import sys
d=sys.stdin.read().split();q,k=int(d[0]),int(d[1]);at=2;L=deque();N={};p=0
for _ in range(q):
    if d[at]=='J':
        g=d[at+1];at+=2;p+=1;s=N.get(g)
        if s is None or s[0]==k: s=N[g]=[0,deque(),g];L.append(s)
        s[0]+=1;s[1].append(p)
    else:
        at+=1
        if not L: print(-1);continue
        s=L[0];print(s[1].popleft())
        if not s[1]: L.popleft();N.pop(s[2],None)
