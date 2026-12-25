Nurse har baar patient check karke table `checks` mein ek line jodti hai. Columns hain `name`, `status` (`in` ya `out`) aur `score`. Baad wali rows nayi hain. Zyada score matlab patient ki haalat zyada kharab.

Har patient ki sirf **sabse nayi** row sahi hai. Doctor un patients ko dekhta hai jo abhi `in` hain, aur unmein bhi sirf wo jinka score in patients ke `k` sabse bade **alag** scores mein aata hai.

**`round_list(checks, k)` likho.** Jin rows ko visit karna hai wo return karo: zyada score pehle, barabar score par `name` alphabetical order mein. Agar koi `in` nahi hai to inhi columns wala khali DataFrame return karo.
