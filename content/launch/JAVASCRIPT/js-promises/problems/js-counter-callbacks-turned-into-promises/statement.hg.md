Post office ke counter ki purani machines callback se jawab deti hain: aap `machine(a, b, ..., done)` call karte ho, aur wo baad mein `done(error, result1, result2, ...)` call karti hai.

**`promisify(fn)` likho.** Wo ek naya function return karta hai. Naye function ko kuch arguments ke saath call karne par `fn` wahi arguments aur uske baad aapke callback ke saath call hota hai, aur ek promise return hota hai.

- `fn` usi `this` ke saath call hona chahiye jo aapke naye function ka hai.
- Call fail hua agar `error` `null` ya `undefined` ke alawa kuch bhi hai. Tab `error` se reject karo. Error code `0` bhi error hai.
- Warna koi result na ho to `undefined` se, ek ho to usi result se, aur do ya zyada ho to unke array se resolve karo.
- Agar `fn` throw kare, to promise phenki hui cheez se reject ho. Naya function khud kabhi throw nahi karta.
- Callback dobara call ho, to baad ki calls se kuch nahi badalta.

Callback turant ya baad mein chal sakta hai. `util.promisify` use mat karo: uske rules alag hain.
