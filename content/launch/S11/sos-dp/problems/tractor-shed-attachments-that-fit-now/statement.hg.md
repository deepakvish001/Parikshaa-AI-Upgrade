Gaon ka ek shed tractor attachments udhaar deta hai. `m` tarah ke hook points hain, `0` se `m - 1` tak. Attachment ek number `x` hai: bit `j` tab `1` hai jab use hook point `j` **chahiye**. Tractor ek number `y` hai jo batata hai uske paas kaun se hook points **hain**. Attachment tractor par tab **fit** hota hai jab tractor ke paas uske saare zaroori points hon.

Shed shuru me khaali hai. `q` events kram se chalao:

- `+ x`: `x` wala ek attachment wapas aata hai ya khareeda jaata hai. Shed me kai barabar attachments ho sakte hain.
- `- x`: `x` wala **ek** attachment le jaaya jaata hai. Kam se kam ek hota hai.
- `? y`: **abhi shed me jitne attachments tractor `y` par fit hote hain, unhe gino.**

Function `shedQueries(m, events)` likho (Python aur C me: `shed_queries`) jo `?` events ke jawab kram se lautaye.
