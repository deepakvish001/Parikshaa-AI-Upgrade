Ek lab ke paas chhota network hai jo January ke aasmaan ki photos mein patang dhoondta hai. Jo unit har photo par 0 deta hai wo **dead** hai: memory leta hai aur kuch nahi seekhta. Saari photos ek saath memory mein nahi aati, isliye ek tool unhe batches mein padhta hai aur batata hai ki har layer ka kitna hissa dead hai. Use ek junior engineer ne likha hai, aur tum uska review kar rahe ho.

`layers` jodon `(W, b)` ki list hai. Jis layer mein $p$ inputs aur $q$ units hain, uske `W` ka shape $(p, q)$ hai aur `b` ka $(q,)$. Numbers ki row $h$ layer se aise guzarti hai

$$h \leftarrow \max(0, \; h W + b)$$

har unit ke liye alag, aur result agli layer mein jaata hai. `batches` 2-D arrays ki list hai, har photo ki ek row; alag batches mein rows ki ginti alag ho sakti hai. `dead_shares(batches, layers)` ko ye **karna chahiye**:

- Har batch ki har row ko saari layers se guzaaro.
- Unit tab dead hai jab poore data set ki **saari** rows par, sab batches mila kar, uska output 0 ho.
- Har layer ke liye uske dead units ki ginti ko uske units ki ginti se divide karke return karo.

Ek list return karo jisme har layer ka ek share ho. Inputs ko mat badalna.

**Logon ko kya dikhta hai.** Wahi network aur wahi photos, par batch size badalne se report badal jaati hai. Saari photos ek hi batch mein hon to shares ek dheemi jaanch se milte hain. Ek-ek photo ke batches par tool kehta hai ki lagbhag sab kuch dead hai, jabki network patang bahut achhe se dhoondta hai.

Program chalta hai. **Galti dhoondo aur `dead_shares` ko theek karo.**
