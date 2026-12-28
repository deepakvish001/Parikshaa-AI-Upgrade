Ek teacher class ko do arrays mein rakhte hain:

- `names` ka shape `(n,)` hai: har bachche ka ek naam.
- `marks` ka shape `(n, d)` hai: har bachche ki ek row, aur `d` subjects mein se har ek ka ek column.

`marks` ki row `i`, `names[i]` ki hai. List marks ke order mein hai, isliye teacher use **shuffle** karna chahte hain: bachchon ko random order mein rakhna. Har bachche ke marks usi ke rehne chahiye.

Row numbers `0` se `n − 1` ke random order ko **permutation** kehte hain: har number theek ek baar aata hai. NumPy ise ek **seed** se banata hai, yaani ek poora number jo random result ko tay kar deta hai:

`order = np.random.default_rng(seed).permutation(n)`

Ye call theek ek baar karo. Phir **nayi row `i` purani row `order[i]` hai**. `order = [2, 0, 1]` ho to pehle purani row 2 aati hai, phir purani row 0, phir purani row 1.

**`shuffle_together(names, marks, seed)` likho.** Naye order mein names aur naye order mein marks, do arrays return karo. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur nayi list print karta hai.
