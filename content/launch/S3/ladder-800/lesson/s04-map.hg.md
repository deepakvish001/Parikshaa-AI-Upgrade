Pehle limits padho, phir ye shabd dhoondho. Har row S3 ka ek auzaar hai.

| Statement me clue | Auzaar | Cost |
|---|---|---|
| n ≤ 20, ya values ki chhoti range | har case par brute force | 2^20 ≈ 10^6 |
| "YES ya NO", "kya sab baraabar ho sakte hain" | ek invariant (parity, sum) ya seedha construction | O(n) |
| "operations ke baad minimum ya maximum", "budget me sabse zyaada cheezein" | sort, phir ek greedy niyam jo saabit ho sake | O(n log n) |
| range ke sum par bahut sawaal | prefix sums | O(n + q) |
| "jode gino", "pehle dekha?" | counts ka hash map, ya sort aur 2 pointers | O(n) average |
| "sabse badi cheez, baar-baar" | priority queue | har kadam O(log n) |
| inserts aur deletes ke saath "x se ≥ sabse paas ki value" | `set` / `TreeSet`, `map` / `TreeMap` | O(log n) |
| 10^5 digits tak ka number | string, digit-digit | O(length) |
| "har move ke baad", kam steps | bilkul waisa simulate karo | steps × har step ki cost |
| t tests, "n ka jod zyaada se zyaada 2·10^5" | har test lagbhag O(n), taazi shuruaat | O(n ka jod) |

Phir speed jaancho: har second lagbhag 10^8 simple steps. n = 2·10^5 par O(n²) yaani 4·10^10 (bahut dheema) aur O(n log n) lagbhag 3.5·10^6 (theek).

> **Note:** Clue ek hint hai, proof nahi. Greedy par bharosa karne se pehle use 2 ya 3 chhote cases par jaancho.
