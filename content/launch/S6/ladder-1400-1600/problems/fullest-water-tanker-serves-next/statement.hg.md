**Har request ke liye batao kis number ka tanker paani deta hai, ya refuse ho to `0`.**

`m` tankers hain, `1` se `m` numbered. Tanker `j` me `cap[j]` litre aata hai aur shuru me full hai. `n` requests ek ke baad ek aati hain. `x` litre ki request par:

1. Sirf colony me **maujood** tankers gine jaate hain. Sabse zyada paani wala chuno. Barabari me chhota number.
2. Koi tanker maujood nahi, ya chune hue me `x` se kam litre hain, to request **refuse** hoti hai aur kuch nahi badalta. Doosra tanker try nahi karte.
3. Nahi to wo `x` litre deta hai. Ab usme `r` se **kam** litre bache to wo refill ke liye nikal jaata hai.

Request `i` ke dauran nikalne wala tanker requests `i+1` se `i+T` tak bahar rehta hai. Request `i+T+1` se wo phir maujood hai, **full**.

`serveRequests(r, T, cap, asks)` likho (Python aur C me: `serve_requests`) jo ye numbers lautaye.
