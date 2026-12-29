Tumhare paas `m` coin values hain, har ek ke kitne bhi coins. **Har wo combination print karo jiska jod theek `k` ho, phir combinations ki ginti.** Ek hi value **kitni bhi baar** use ho sakti hai, aur order se fark nahi (`2 3` aur `3 2` ek hi hain), isliye har ek ke coins **non-decreasing** order me likho.

Unhe dictionary order me likho. Coins `5 1 2` aur `k = 5` ke liye: `1 1 1 1 1`, `1 1 1 2`, `1 2 2`, `5`.

Ek line me ek combination, coins ek space se alag. Koi na ho to sirf ginti `0` print karo.

Coins kisi bhi order me aate hain. **Sorted** coins par recursive function `findCombos(coins, start, left, cur, lines)` likho (Python aur C me: `find_combos`; exact parameters starter me hain). `cur` me ab tak diye coins hain, `left` baaki rakam. `coins[start]` se aage har coin try karo: use `cur` me daalo, usi `start` (taaki dobara use ho) aur ghate hue `left` ke saath call karo, phir nikaalo. Coin `left` se bada hote hi ruk jao. `left` `0` ho to `cur` ko `lines` me ek line banao. Kitne combinations likhe, wo return karo.
