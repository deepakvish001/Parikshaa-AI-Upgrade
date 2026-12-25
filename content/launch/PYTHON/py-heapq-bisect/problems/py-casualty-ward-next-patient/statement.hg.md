Ek hospital mein do casualty wards hain, `A` aur `B`. Har aane wale patient ko ek severity number milta hai, aur ward ka doctor hamesha sabse serious patient ko leta hai.

**Class `Ward` likho** jisme teen methods hon. `add(name, severity)` patient ko waiting room mein daalta hai. `call()` sabse badi severity wale patient ko hata kar uska naam return karta hai; barabar severity mein wo jo is ward mein pehle add hua tha. Agar koi wait nahi kar raha, to `call()` `"-"` return karta hai. `waiting()` batata hai ki kitne patients wait kar rahe hain.

Class ke aas paas ka program likha hua hai. Wo do alag wards banata hai, aur har `call` par naam aur us ward mein bache patients ki ginti print karta hai.
