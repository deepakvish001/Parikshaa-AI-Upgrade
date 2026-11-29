Hash table ko 1 bucket me 2 keys ke liye ek niyam chahiye. Iske 2 mukhya parivaar hain.

**Chaining.** Har bucket apni keys ki ek chhoti list (chain) rakhta hai. Insert chain me jodta hai; find us par chalta hai aur keys ko `==` se milata hai. `bucket = key % 4` wale 4 buckets, 12, 7, 5, 16, 9 ke baad:

| Bucket | Chain |
|---|---|
| 0 | 12 → 16 |
| 1 | 5 → 9 |
| 2 | (khaali) |
| 3 | 7 |

16 dhoondhna pehle 12, phir 16 check karta hai. 4 dhoondhna bucket 0 me 12 aur 16 check karke ruk jaata hai: nahi mila. C++ `unordered_map` aur Java `HashMap` dono chaining use karte hain.

**Open addressing.** Har key khud array me rehti hai. Agar home slot bhara hai, to table ek tay kram me doosre slots **probe** karta hai. Sabse seedha **linear probing** hai: home, home + 1, home + 2, ..., ant par shuru se. Find wahi raasta pakadta hai aur key par ya khaali slot par rukta hai.

**Hal kiya udaharan 2: 8 slots me linear probing.** Keys 10, 18, 3, 26, 11, 7 `home = key % 8` ke saath jaati hain. 10, 18 aur 26 ka home 2 hai, aur 3 aur 11 ka home 3, to milkar ye slots 2 se 6 ko 1 **cluster** ki tarah bharti hain. 26 aur 11 dono ko 4 probes lagte hain. 34 (home 2) khaali slot 0 tak pahunchne se pehle 7 slots probe karta hai.

| | Chaining | Open addressing |
|---|---|---|
| Keys kahan rehti hain | buckets par lists me | array ke slots me |
| Erase | list se hatao | "deleted" nishaan chahiye |
| Memory | har key ka ek node | 1 array, cache ke liye achha |

> **Note:** Open addressing me erase slot ko seedha khaali nahi kar sakta. Baad ka find us chhed par ruk kar uske baad rakhi keys chhod dega.
