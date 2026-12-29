Trustee Mrs. Rao likhti hain: "Museum ke page par 100 bronzes likhe hain. Aapki copy mein 98 hain. Kaunse do nahi hain, aur kyun?" Copy raat bhar mein bani thi, aur poora catalogue phir se padhne mein ek aur raat lagegi. Par museum ka server ginti kar sakta hai.

**`explain_gap(client, rows, top)` likho.** `rows` tumhari copy hai, aisi list: `{"no": 1207, "title": "Dancing figure"}`. Numbers `1` se `top` tak jaate hain, par bahut se kabhi use hi nahi hue, isliye numbers mein khaali jagah ka apne aap koi matlab nahi. `client` se do sawaal pooch sakte ho:

- `client.count(first, last)` batata hai ki museum ke paas kitne records hain jinka `no` `first` se `last` tak hai, dono milakar.
- `client.look(no)` `"open"`, `"closed"` ya `"unused"` lautata hai. Closed record gina jaata hai, par export ko nahi milta: use sirf museum dekh sakta hai.

Tumhari copy ka har `no` museum ke catalogue mein bhi hai, aur raat ke baad kuch nahi badla. Par copy mein ek hi `no` **ek se zyada baar** ho sakta hai.

Ek dict return karo jismein un numbers ki do lists hon jo tumhari copy mein nahi hain: `lost`, yaani open wale (hamari galti), aur `closed`. Unka kram koi matlab nahi rakhta.

Server dheema hai. `m` records missing hon to dono tarah ke sawaal milakar zyada se zyada `50 * (m + 1)` pooch sakte ho; uske baad server tumhara program rok deta hai. Function ke aas paas ka program museum ban jaata hai aur dono lists sort karke print karta hai.
