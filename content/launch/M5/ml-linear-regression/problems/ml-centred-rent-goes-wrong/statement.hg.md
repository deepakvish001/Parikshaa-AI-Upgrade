**Bug dhoondho.** Ek hostel maalik ka program $d$ ishaaron se kamre ka kiraya seekhta hai, jaise area, floor aur station tak ke minute:

$$\text{rent} = b + w_1 x_1 + \ldots + w_d x_d$$

Yahan $x_1, \ldots, x_d$ ek kamre ke ishaare hain, $w_1, \ldots, w_d$ unke weights hain, aur $b$ base kiraya hai. Program ko $b$ aur weights aise chunne chahiye ki jaane hue kamron par galtiyon ke squares ka sum sabse kam ho. Program pehle data ko **centre** karta hai: har ishaare ke column se us ishaare ka average ghatata hai, aur kirayon se average kiraya. Is tarah jo weights milte hain wo sahi hain. Baaki sahi nahi hai:

- Jis naye kamre ke baare mein **akele** poocho, use hamesha jaane hue kamron ka average kiraya milta hai, uske ishaare kuch bhi hon.
- **Wahi** naya kamra doosre kamron ke saath poocho to uska kiraya badal jaata hai.
- Jo base kiraya $b$ wo batata hai, wo us kamre ka kiraya nahi hai jiske saare ishaare 0 hon.

**`centred_fit(X, y, X_new)` ko theek karo.** `X` ka shape `(n, d)` hai, isme jaane hue kamre hain, `y` ka shape `(n,)` hai, isme unke kiraye hain, aur `X_new` ka shape `(m, d)` hai, isme naye kamre hain. Teen cheezein return karo: `b`, `d` weights ka array, aur `m` andaze wale kirayon ka array. `b` aur weights un ishaaron ke liye hain **jaise wo diye gaye hain**, centre kiye hue nahi. Inputs ko mat badalna.

Starter mein toota hua function hai. Use theek karo ya dobara likho. Uske aas paas ka program cases padhta hai aur result print karta hai, aur usme koi galti nahi hai.
