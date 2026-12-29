Push notification log ke har hisse ke liye wo phones gino jinhe paas-paas bahut pushes mile.

- Log me bhejne ke kram me `n` entries hain. Entry `i` (`1` se numbered) kehti hai ki minute `times[i]` par phone `phones[i]` ko push gaya. Times kabhi ghatte nahi.
- Phone part `l..r` me **flooded** hai agar us par koi `k` pushes, **saare usi part ki entries**, `d` minute ke andar bheje gaye: `k` me se aakhri minus pehla zyada se zyada `d`.

`q` sawaal `l r` hain, har ek alag. **Har ek ke liye batao entries `l..r` me kitne alag phones flooded hain.**

Function `floodedPhones(n, k, d, times, phones, queries)` likho (Python aur C me: `flooded_phones`) jo jawab sawaalon ke kram me lautaye. Function me `times` aur `phones` index `0` se shuru hote hain, jabki `l` aur `r` entries ko `1` se ginte hain.
