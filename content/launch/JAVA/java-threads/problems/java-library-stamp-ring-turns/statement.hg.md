`k` threads se ek-ek karke stamp lagwao; baari ek gol ghere mein chalti hai jo kabhi ulta ho jaata hai.

Helpers `1` se `k` hain; helper `i` ke paas theek `quota[i]` stamps ki ink hai.

- Pehla stamp sabse chhote number wala ink wala helper lagata hai, baari upar jaati hai (`k` ke baad `1`).
- Jis stamp ka number (sab helpers mein 1 se gin kar) `r` ka multiple ho, uske baad direction ulta hota hai. `r` `0` ho to kabhi nahi.
- Agli baari current direction mein sabse paas wale helper ko **jiske paas ink ho**; kisi aur ke paas na ho to wahi dobara.

**Class `StampRing` likho**: constructor `StampRing(int[] quota, int r)` aur method `boolean stamp(int id, Runnable press) throws InterruptedException`, `id` `0` se `k-1`. Helper `id` ke paas ink na ho to turant `false`. Warna uski baari ka wait karo, `press.run()` ek baar chalao, baari aage do, `true` return karo.

Har thread `false` milne tak `stamp` call karta hai. Program threads ko helper `k` se `1` tak start karta hai, aur kuch der koi stamp na ho to `STUCK` print karta hai.
