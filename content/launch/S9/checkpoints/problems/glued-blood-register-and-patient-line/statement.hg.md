**Batao kitne patients ko bag milta hai, aur aakhir me bache pehle bag ki position kya hai** (position `1` se shuru; koi bag na bache to `0`).

Bags aur patients dono ek-ek line me **bina space ke** likhe hain. Group `O`, `A`, `B` ya `AB` hota hai, uske baad `+` ya `-`. To `AB-O+` matlab pehle `AB-`, phir `O+`.

Bag patient ko tabhi diya ja sakta hai jab:

- bag ke group ka har letter `A` ya `B` patient ke group me bhi ho (`O` bag me aisa koi letter nahi);
- `+` bag sirf `+` patient ko jaata hai.

Patients kram se aate hain. Har ek ko **ek** bag milta hai: bache hue fit bags me se **sabse pehle likha gaya**. Koi fit na ho to wo khaali haath jaata hai.

Function `serveLine(bags, patients)` likho (Python aur C me: `serve_line`) jo ye do numbers lautaye.
