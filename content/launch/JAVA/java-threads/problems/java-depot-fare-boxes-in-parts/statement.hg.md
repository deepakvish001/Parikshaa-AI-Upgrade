`n` fare boxes ka paisa `k` blocks mein baant kar gino, har block ke liye ek thread.

Blocks order mein paas paas wale boxes hain. Pehle `n % k` blocks mein `n / k + 1` boxes hote hain, baaki mein `n / k`.

**Method `static long[] countBoxes(Meter meter, int n, int k)` likho.**

- Har block **apne alag thread** se gina jaana chahiye.
- `meter.read(i)` box `i` (`0` se) ka paisa deta hai. Har box exactly ek baar padho, aur main thread se kabhi nahi.
- Saare threads khatam hone ke baad teen numbers return karo: saare boxes ka paisa, sabse zyada paise wale block ka number (`1` se; tie par **sabse chhota** number), aur us block ka paisa.

Tumhare method ke aas paas ka program likha hua hai. Wo tumhare teen numbers turant print karta hai, aur phir ye ki kitne alag threads ne boxes padhe.
