import sys
def main():
    D=sys.stdin.read().split(); at=1
    for _ in range(int(D[0])):
        n,d,K=map(int,D[at:at+3]); lam=float(D[at+3]); at+=4
        def tab(r,w):
            nonlocal at
            o=[[float(z) for z in D[at+i*w:at+i*w+w]] for i in range(r)]; at+=r*w; return o
        y=tab(1,n)[0]; X=tab(n,d); W=tab(K,d); C=list(zip(*X)); best=None
        for w in W:
            r=[b-sum(p*q for p,q in zip(a,w)) for a,b in zip(X,y)]
            sq=sum(z*z for z in r); al=sum(p*q for p,q in zip(r,y))
            big=max(abs(sum(p*q for p,q in zip(c,r))) for c in C)
            cost=sq/2+lam*sum(map(abs,w))
            s=al/sq if sq else 0.0
            if big: s=max(-lam/big,min(lam/big,s))
            f=s*al-s*s*sq/2
            best=f if best is None else max(best,f)
            print("%.9f %.9f %.9f"%(cost,best,cost-best))
main()
