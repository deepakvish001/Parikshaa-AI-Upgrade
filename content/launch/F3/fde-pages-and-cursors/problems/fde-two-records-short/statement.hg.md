Pata karo ki tumhari copy mein kaunse records nahi hain aur kyun, server se kam sawaal poochkar.

Ek trustee poochti hain ki museum ke catalogue ki copy mein museum ke page se do records kam kyun hain. Poora catalogue phir se padhne mein ek raat lagegi, par server ginti kar sakta hai.

**`explain_gap(client, rows, top)` likho.** `rows` tumhari copy hai, aisi list: `{"no": 1207, "title": "Dancing figure"}`. Numbers `1` se `top` tak jaate hain, par bahut se kabhi use hi nahi hue, isliye numbers mein khaali jagah ka apne aap koi matlab nahi. `client` se do sawaal pooch sakte ho:

- `client.count(first, last)` batata hai ki museum ke paas kitne records hain jinka `no` `first` se `last` tak hai, dono milakar.
- `client.look(no)` `"open"`, `"closed"` ya `"unused"` lautata hai. Closed record gina jaata hai, par export ko nahi milta: use sirf museum dekh sakta hai.

Tumhari copy ka har `no` museum ke catalogue mein bhi hai, aur tab se kuch nahi badla. Par copy mein ek hi `no` **ek se zyada baar** ho sakta hai.

`m` records missing hon to dono tarah ke sawaal milakar zyada se zyada `50 * (m + 1)` pooch sakte ho; uske baad server tumhara program rok deta hai.

Un numbers ki **do lists wala dict return karo** jo tumhari copy mein nahi hain, kisi bhi kram mein: `lost`, yaani open wale (hamari galti), aur `closed`.
