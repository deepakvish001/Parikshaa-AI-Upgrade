Raat ko ek bus depot mein `n` fare boxes ek line mein hain, aur ginne ke liye `k` clerks. Boxes ko order mein paas paas wale `k` blocks mein kaata jaata hai. Pehle `n % k` blocks mein `n / k + 1` boxes hote hain, baaki mein `n / k`.

**Method `static long[] countBoxes(Meter meter, int n, int k)` likho.** Har block **apne alag thread** se gina jaana chahiye. `meter.read(i)` box `i` (`0` se) ka paisa deta hai; har box exactly ek baar padho, aur main thread se kabhi nahi. Saare threads khatam hone ke baad teen numbers return karo: saare boxes ka paisa, sabse zyada paise wale block ka number (`1` se; tie par **sabse chhota** number), aur us block ka paisa.

Tumhare method ke aas paas ka program likha hua hai. Wo tumhare teen numbers turant print karta hai, aur phir ye ki kitne alag threads ne boxes padhe.
