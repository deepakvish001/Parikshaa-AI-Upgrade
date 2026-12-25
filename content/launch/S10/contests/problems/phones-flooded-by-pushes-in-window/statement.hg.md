Ek startup ke paas `n` push notifications ka log hai, usi kram me jisme wo bheje gaye. Entry `i` (number `1` se) kehti hai ki minute `times[i]` par phone `phones[i]` ko ek push gaya. Log me times kabhi ghatte nahi.

Koi phone log ke hisse `l..r` me **flooded** hai agar us phone ke kuch `k` pushes, **jo sab usi hisse ki entries hain**, `d` minutes ke andar bheje gaye: un `k` me se aakhri ghata pehla zyada se zyada `d` hai.

`q` sawaal hain, har ek pair `l r`. **Har sawaal ke liye batao ki entries `l..r` me kitne alag phones flooded hain.** Har sawaal alag se hai.

Function `floodedPhones(n, k, d, times, phones, queries)` likho (Python aur C me: `flooded_phones`) jo sawaalon ke kram me jawab lautaye. Function me lists `times` aur `phones` index `0` se shuru hoti hain, jabki `l` aur `r` entries ko `1` se hi ginte hain.
