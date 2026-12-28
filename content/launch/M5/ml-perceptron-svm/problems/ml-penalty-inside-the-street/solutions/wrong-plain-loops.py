import sys
def street_penalty(X,y,W,B,lam,corner):
    n=len(X); J=[];GW=[];GB=[]
    for w,b in zip(W,B):
        pay=0.0;gb=0.0;gw=[0.0]*len(w)
        for x,l in zip(X,y):
            m=l*(sum(p*q for p,q in zip(w,x))+b)
            if m<1: a=1.0
            elif m==1: a=corner
            else: continue
            pay+=1-m; gb+=a*l
            for j in range(len(w)): gw[j]+=a*l*x[j]
        J.append(lam/2*sum(v*v for v in w)+pay/n);GB.append(-gb/n);GW.append([lam*v-g/n for v,g in zip(w,gw)])
    return J,GW,GB
def main():
    r=sys.stdin.readline
    for _ in range(int(r())):
        h=r().split();n,d,m=map(int,h[:3]);lam,c=float(h[3]),float(h[4])
        X=[list(map(float,r().split())) for _ in range(n)];Bo=[list(map(float,r().split())) for _ in range(m)]
        J,GW,GB=street_penalty([x[:d] for x in X],[x[d] for x in X],[b[1:] for b in Bo],[b[0] for b in Bo],lam,c)
        for k in range(m): print(" ".join("%.9f"%(v+0.0) for v in [J[k],GB[k],*GW[k]]))
main()
