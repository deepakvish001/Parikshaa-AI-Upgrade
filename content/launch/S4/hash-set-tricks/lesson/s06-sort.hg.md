Values sort karo, aur 2 cheezein aasaan ho jaati hain: barabar values saath baithti hain, aur lagataar values ek doosre ke bagal me. Tab sabse lamba run 1 scan hai: `sort` aur `unique` ke baad, block ko tab tak badhao jab tak `b[j + 1] == b[j] + 1`.

Is section ka program Jhansi ki berths ko isi tarah hal karta hai. Blocks badhte order me nikalte hain: 5..8, 22..26, 40..41 aur 60..60. Sabse lamba ab bhi 5 hai.

**Jaal: repeats.** `unique` ke bina sorted list me `22 23 24 24 25 26` hai. Dohraya 24 +1 wala check tod deta hai, aur program 5 ki jagah 3 kehta hai. Pehle barabar padosi chhodo, ya scan me unhe "koi badlaav nahi" maano.

| | hash set | sort |
|---|---|---|
| time | average O(n) | O(n log n), hamesha |
| extra memory | ek set, array se kai guna (Java me boxed objects) | kuch nahi (in place) |
| jawab ka order | koi nahi | badhta hua, muft me |
| bure inputs | bani-banayi keys hash ko dheema kar sakti hain | koi nahi |
| values 1-1 karke aati hain, beech me sawaal | theek | baar-baar re-sort karna padega |

**Sorting chuno** jab jawab order me print karna ho, jab saara data kisi sawaal se pehle ek baar padha jaata ho, ya jab memory tang ho. Java ka `HashSet<Integer>` har value ko box karta hai, isliye usi kaam ke liye `int[]` sort karna aksar tez hota hai.

**Hashing chuno** jab inserts aur sawaal mile-jule aayein, jab tum (r, c + 1) jaise pairs ke padosiyon ke baare me poochho, ya jab window data par sarakta hai.

n = 2·10^5 ke liye n log n lagbhag 3.5·10^6 steps hai, to dono plan tez hain. Jab dono fit hon, wo chuno jise sahi likhna aasaan ho.

> **Note:** Sorting "agli badi value" bhi muft me deta hai. Hash set x + 1, x + 2, aur aage aazmaye bina iska jawab nahi de sakta.
