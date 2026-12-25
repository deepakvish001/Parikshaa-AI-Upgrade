Mess counter par tokens ek ek karke aate hain. Kuch stations token ka number badalte hain, kuch sirf khaas tokens ko aage jaane dete hain, aur kuch thode tokens ke baad line band kar dete hain. Zaroorat se pehle koi token box se nahi nikalna chahiye.

**Teen generator functions likho.** `source` koi bhi iterable hai.

- `lazyMap(source, f)` source ke har `x` ke liye `f(x)` yield karta hai.
- `lazyFilter(source, keep)` har wo `x` yield karta hai jiske liye `keep(x)` true hai.
- `lazyTake(source, k)` source ki pehli `k` values yield karta hai, ya kam hon to sab. Ye source se koi aisi value kabhi nahi maangta jo wo yield nahi karega; `k = 0` par kuch nahi maangta.

Driver inhe stations ke order mein jodta hai aur line ke ant ko `for...of` se padhta hai, `w` values ke baad ruk jaata hai. Wo ginta hai ki box se kitne tokens nikale gaye. Teeno mein se koi aage nahi padh sakta.
