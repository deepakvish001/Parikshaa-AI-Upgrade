`n` orders hain jo ek time par ek, bina break ke, minute 0, se shuru karke kisi bhi kram me bante hain. Order `i` me aam taur par `a[i]` minute lagte hain aur use minute `d[i]` **tak** poora hona zaroori hai. **Saare orders time par poore karne ke liye sabse kam total payment nikaalo.** Agar poori madad ke baad bhi na ho sake, to jawab `-1` hai.

Time bachane ke do tareeke hain, dono poore minutes me:

- **Ek order par helper.** Order `i` par bacha har minute `c[i]` rupaye ka hai. Order kabhi `b[i]` minute se kam nahi le sakta.
- **Jaldi shuru karna.** Minute 0 se `E` minute tak pehle shuru kar sakte ho. Pehla early minute `e` rupaye ka, doosra `2e`, aur `k`-wa `k · e` ka. Deadlines nahi khisaktin.

Function `minPayment(n, E, e, a, b, d, c)` likho (Python aur C me: `min_payment`) jo ye rakam lautaye.
