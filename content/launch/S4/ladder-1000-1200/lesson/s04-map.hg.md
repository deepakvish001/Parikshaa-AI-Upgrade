Ye map poore S4 ko cover karta hai. Baayein column ko "statement kehta hai" padho, aur daayein column ko try karne wala pehla auzaar. Kai problems ko ek saath 2 rows chahiye.

| Statement me clue | Pehle try karne wala auzaar |
|---|---|
| "l se r tak ka total", ek fixed array par kai baar poochha gaya | prefix sums |
| "l se r tak har jagah c jodo", kai baar, phir aakhri array | difference array, phir 1 prefix pass |
| yahi grid par: rectangle ke totals ya rectangle updates | 2D prefix sums ya 2D difference array |
| "kisi bhi stretch ka sabse achha total", values negative ho sakti hain | Kadane |
| sorted data, "sum X wala pair", ya 2 sorted lists | two pointers |
| "har k lagaataar", "length k ka har block" | fixed sliding window |
| kisi niyam ke saath "sabse lamba ya sabse chhota stretch", values negative nahi | variable sliding window |
| "in place", "O(1) extra memory", 1 se n tak values | in-place tricks: write pointer, swaps, index se marking |
| grid jo ghumaaya jaata hai, ya rings ya spiral me chala jaata hai | matrix patterns: 4 boundaries |
| "kitni baar", "same values same counts ke saath" | counts ka hash map, ya chhoti values ke liye count array |
| "pehle dekha?", "distinct", "repeats hatao" | set |
| "theek T total wala stretch", values negative ho sakti hain | prefix sums + hash map |
| "same letters doosre kram me", "palindrome" | string patterns: 26 counts, signature, dono siron se 2 pointers |
| "kram ke baad padosi", "sabse paas", 0 se 10^5 tak values | sort, ya counting sort, phir 1 scan |
| "a aur b ke beech", "zyaada se zyaada x", kai sawaal | ek baar sort, phir binary search |
| "sabse chhota x jo chal jaaye", "sabse bada x jo ab bhi chale" | jawab par binary search |
| "jitne zyaada ho sake", "sabse kam", aisa choice jo local lage | sort, phir greedy; use brute force se jaancho |
| "xor", "and", "or", "on ya off", ya n ≤ 20 | bits; n ≤ 20 ke liye saare 2^n subsets par bitmask |
| "divide karta hai", "gcd", "prime", "har a din" | number theory: gcd, sieve, inclusion-exclusion |
| "mod 10^9 + 7 me print karo", bahut badi powers | modular arithmetic: har kadam ke baad reduce, fast power |
| "koi bhi sahi jawab print karo", "aisa array banao ki" | constructive: chhote cases se pattern, phir checker |
| 10^9 tak ki values par hash map, hacks ya kai tests ke saath | hashing ke jaal: safe hash, ya uski jagah sort |
| "mera jawab galat hai aur samajh nahi aa raha kyun" | stress testing: brute force aur random generator |

Map ke baad 3 checks aate hain.

- **Size check.** Limits batati hain ki tum kitni cost de sakte ho, lagbhag 10^8 simple steps per second par.

| Limit | Fit hone wali cost |
|---|---|
| n ≤ 20 | O(2^n · n): har subset try karo |
| n ≤ 5000 | O(n^2): saare pairs |
| n up to 2 · 10^5 | O(n) ya O(n log n): 1 pass, sort, map ya binary search |
| n ya koi value up to 10^18 | O(log n) ya formula: binary search, fast power, gcd |

- **Negative check.** Kya koi value negative ho sakti hai? To sum window toot jaati hai, kyunki lambe stretch ka total chhota ho sakta hai. Kadane lagao, ya map ke saath prefix sums.
- **Exact ya range check.** Exact match ("theek", "barabar") hash map hai. Range ya kram ("zyaada se zyaada", "beech", "k-th") sort aur binary search hai. Hash map ko kram ka kuch pata nahi.
