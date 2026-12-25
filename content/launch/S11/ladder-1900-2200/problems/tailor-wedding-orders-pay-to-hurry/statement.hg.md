Shaadi ka season hai aur tailor ke paas `n` orders hain. Wo ek time par ek order banati hai, bina break ke, shop khulne par minute 0 se shuru karke, apni marzi ke kram me.

Order `i` me aam taur par `a[i]` minute lagte hain aur use minute `d[i]` **tak** poora hona zaroori hai. Time bachane ke uske paas do tareeke hain, dono poore minutes me:

- **Ek order par helper.** Order `i` par bacha har minute `c[i]` rupaye ka hai. Order kabhi `b[i]` minute se kam nahi le sakta.
- **Shop jaldi kholna.** Wo minute 0 se `E` minute tak pehle shuru kar sakti hai. Pehla early minute `e` rupaye ka, doosra `2e`, aur `k`-wa `k · e` ka, kyunki aur jaldi uthna mushkil hota jaata hai. Deadlines nahi khisaktin.

**Saare orders time par poore karne ke liye sabse kam total payment nikaalo.** Agar poori madad ke baad bhi na ho sake, to jawab `-1` hai.

Function `minPayment(n, E, e, a, b, d, c)` likho (Python aur C me: `min_payment`) jo ye rakam lautaye.
