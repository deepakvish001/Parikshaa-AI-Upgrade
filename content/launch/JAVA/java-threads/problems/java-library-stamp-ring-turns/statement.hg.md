Library mein `k` helpers gol ghere mein baithe hain, number `1` se `k`, aur har ek ek thread hai. Wo nayi kitabon par ek-ek karke stamp lagate hain. Helper `i` ke paas theek `quota[i]` stamps ki ink hai.

Pehla stamp sabse chhote number wala helper lagata hai jiske paas ink ho, aur baari upar ki taraf jaati hai (`k` ke baad `1`). Har us stamp ke baad jiska number (sab helpers mein 1 se gin kar) `r` ka multiple ho, direction ulta ho jaata hai. `r` `0` ho to kabhi nahi ulta hota. Agli baari current direction mein sabse paas wale us helper ko milti hai **jiske paas abhi ink hai**; kisi aur ke paas na ho to wahi helper dobara.

**Class `StampRing` likho.** Isme constructor `StampRing(int[] quota, int r)` aur method `boolean stamp(int id, Runnable press) throws InterruptedException` hai, jahan `id` `0` se `k-1` tak hai. Helper `id` ke paas ink na ho to turant `false` return karo. Warna is helper ki baari ka wait karo, `press.run()` ek baar chalao, baari aage do aur `true` return karo.

Har thread `stamp` baar baar call karta hai jab tak `false` na mile. Program threads ko helper `k` se helper `1` tak start karta hai, aur kuch der koi stamp na ho to `STUCK` print karta hai.
