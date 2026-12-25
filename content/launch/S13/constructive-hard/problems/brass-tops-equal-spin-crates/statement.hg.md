Channapatna ke ek khilone banane wale ne peetal ke `2 · k · k` lattu banaye hain. Weights barabar steps me badhte hain: sabse halka `a` gram ka hai, agla `a + d`, phir `a + 2d`, aur aise hi `a + (2 · k · k - 1) · d` tak.

Ye `k` dukaanon ko jaate hain, har dukaan ko ek crate. Kisi dukaan ko dhokha na lage, isliye saare crates teen cheezon me barabar hone chahiye:

- lattuon ki ginti, yaani har crate me `2 · k` lattu;
- total weight;
- **total spin**, yaani weights ke squares ka jod.

**Saare lattuon ko aise `k` crates me baanto.** Har allowed input ke liye ye mumkin hai. Agar kai tareeke hon, to koi bhi ek print karo.

Function `equalCrates(k, a, d)` likho (Python aur C me: `equal_crates`) jo crates lautaye.
