Patient checks ke log se un patients ki list banao jinhe visit karna hai.

**`round_list(checks, k)` likho.** `checks` me columns `name`, `status` (`in` ya `out`) aur `score` hain. Baad wali rows nayi hain. Zyada score matlab patient ki haalat zyada kharab.

Har patient ki sirf **sabse nayi** row sahi hai. Un patients ko visit karo jo abhi `in` hain, aur unme bhi sirf wo jinka score in patients ke `k` sabse bade **alag** scores me aata hai.

**Visit wali rows return karo:** zyada score pehle, barabar score par `name` alphabetical order me. Agar koi `in` nahi hai to inhi columns wala khaali DataFrame return karo.
