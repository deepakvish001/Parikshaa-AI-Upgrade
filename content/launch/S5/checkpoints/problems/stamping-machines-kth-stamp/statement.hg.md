Rajkot ki ek factory me `n` thappa (stamping) machines hain, number `1` se `n` tak. Machine `i` pehla thappa second `a` par lagati hai. Agle thappe se pehle `d` second ka wait hota hai. Machines thakti hain, isliye **har wait ke baad agla wait `g` second lamba ho jaata hai**.

Yaani machine `i` in seconds par thappa lagati hai: `a`, `a + d`, `a + d + (d + g)`, `a + d + (d + g) + (d + 2g)`, aur aage aise hi.

Saare thappe samay ke kram me likhe jaate hain. Ek hi second ke thappe machine number se likhe jaate hain, chhota pehle. **Is list ke `k`-wein thappe ka second aur machine batao.**

Function `kthStamp(k, machines)` likho (Python aur C me: `kth_stamp`).
