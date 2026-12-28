Surat ki ek shop app har search par sarees ki list dikhati hai. Purani searches ke liye team ko pata hai ki kaunse results achhe the. Matrix `rel` ki row $i$ ek search hai, usi order mein jo screen par dikha: achhe result ke liye `1`, kharab ke liye `0`.

Kharidne wala sirf pehle $k$ results dekhta hai. $r_i$ search $i$ ke pehle achhe result ki jagah hai (ginti **1** se). Search $k$ par tabhi ginti mein aati hai jab usme achha result ho aur $r_i \le k$ ho. $q$ searches ke saath:

$$\text{hit}(k) = \frac{1}{q} \cdot \#\{i : r_i \le k\}$$

$$\text{MRR}(k) = \frac{1}{q} \sum_{i:\ r_i \le k} \frac{1}{r_i}$$

Jis search ke pehle $k$ mein koi achha result nahi, wo dono ko 0 deti hai, par $q$ mein **phir bhi gini jaati hai**. Pehle ke baad ke achhe results kuch nahi badalte. Agar $k$ row se bada ho, to kharidne wala poori row dekhta hai.

**`first_good(rel, ks)` likho.** `rel` 0 aur 1 ki matrix hai, ek row ek search; `ks` 1-D integer array hai. Uski values kisi bhi order mein aa sakti hain aur dobara bhi. `ks` jitne lambe do 1-D arrays return karo: har `k` ka hit rate aur MRR, `ks` ke order mein. Inputs ko mat badalna.

Function ke aas paas ka program cases padhta hai aur result print karta hai.
