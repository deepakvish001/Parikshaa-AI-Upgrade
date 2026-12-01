Ye ek debugger session hai, frames me. Neeche wala program `{-4, -2, -7}` ki sabse badi value chhapna chahiye, jo −2 hai. Wo `max = 0` chhapta hai. Koi flag shikayat nahi karta, kyunki code jaayaz hai; logic galat hai, aur yahi debugger ka kaam hai.

Plan: `-g -O0` ke saath compile karo (ya Java file IntelliJ me kholo), `if (a[i] > best)` wali line par breakpoint lagao, `best` aur `a[i]` ko Watch me jodo, aur har loop round par ek baar Continue dabao. Call stack bhi dekho: loop chalte waqt `maxOf` `main` ke upar baitha hai.

Wo pal dekho jab bug dikhta hai. `best` 0 se shuru hota hai, jo array ki har value se upar hai, to saare 3 rounds me `a[i] > best` false hai aur `best` kabhi nahi badalta. Fix 1 line ka hai: `best = a[0]` se shuru karo, aur program `max = -2` chhapta hai.
