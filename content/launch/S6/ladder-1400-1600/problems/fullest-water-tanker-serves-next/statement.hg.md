Ek colony office ke paas `m` water tankers hain, number `1` se `m` tak. Tanker `j` me `cap[j]` litre aata hai aur shuru me wo full hai. `n` ghar ek ke baad ek paani maangte hain.

`x` litre ki request par:

1. Sirf wo tankers gine jaate hain jo colony me **maujood** hain. Unme sabse zyada paani wala chuno. Do me barabar ho to chhota number chuno.
2. Agar koi tanker maujood nahi, ya chune hue me `x` se kam litre hain, to request **refuse** hoti hai aur kuch nahi badalta. Doosra tanker try nahi karte.
3. Nahi to wo `x` litre deta hai. Ab agar usme `r` se **kam** litre bache, to wo refill ke liye nikal jaata hai.

Jo tanker request `i` ke dauran nikalta hai wo requests `i+1` se `i+T` tak bahar rehta hai. Request `i+T+1` se wo phir maujood hota hai, **full**.

**Har request ke liye batao ki kis number ka tanker paani deta hai, ya refuse ho to `0`.**

Function `serveRequests(r, T, cap, asks)` likho (Python aur C me: `serve_requests`) jo ye numbers lautaye.
