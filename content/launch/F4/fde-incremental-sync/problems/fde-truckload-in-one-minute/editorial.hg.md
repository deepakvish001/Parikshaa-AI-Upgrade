## Samasya

**Har change ek hi baar bhejo, chahe run us minute ke beech mein khatam ho jo abhi bhar hi raha hai.**

```text
Input
1
{"runs": [[{"lot": "L1", "bags": 40, "changed_at": "2026-12-29 13:50"}, {"lot": "L2", "bags": 25, "changed_at": "2026-12-29 14:05"}], [{"lot": "L3", "bags": 30, "changed_at": "2026-12-29 14:07"}], []]}

Output
[{"sent": [["L1", "2026-12-29 13:50", 40], ["L2", "2026-12-29 14:05", 25]], "state": {"at": "2026-12-29 14:05", "sent": ["L2"]}}, {"sent": [["L3", "2026-12-29 14:07", 30]], "state": {"at": "2026-12-29 14:07", "sent": ["L3"]}}, {"sent": [], "state": {"at": "2026-12-29 14:07", "sent": ["L3"]}}]
```

Run 1 14:05 par khatam hoti hai, `sent` mein L2 ke saath. Run 2 14:05 se maangti hai, use L2 aur L3 milte hain, aur wo sirf L3 bhejti hai. Ab minute 14:07 hai aur L2 ka naam hat jaata hai.

## Samasya samjho

- Akela `at` nahi bata sakta ki us minute ka kitna hissa dekha gaya. Ye `sent` batata hai.
- Change ka naam lot aur minute ki jodi hai. Akela lot nahi.

> **Note:** Second ya millisecond wale time mein ye kam hota hai, par hota zaroor hai. Bulk entry ek hi pal mein sainkdon rows likh deti hai.

## Hal tak pahuncho

### Example 1: minute 09:30 mein teen runs

Run 1 A bhejti hai, state 09:30 aur A hai. Run 2 ko A aur B milte hain, wo B bhejti hai; state mein A aur B hone chahiye. Run 3 ko A, B aur C milte hain, wo C bhejti hai.

**Kyun ye example?** Agar run 2 sirf B rakhti, to run 3 A ko dobara bhej deti.

### Brute force

Aaj tak bheje gaye saare changes ki list rakho aur milao. Ye sahi hai, par ye list hamesha badhti rehti hai.

### Optimal

`at` se maango. Row rakho agar uska minute baad ka hai, ya uska lot `sent` mein nahi hai. Naya `at` rakhi hui rows ka sabse bada minute hai. Naya `sent` us minute ke unke lots hain, aur minute wahi ho to purane naam bhi saath mein.

## Code likho

Input padho, `new_changes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m) per run for m rows received hai aur extra space O(m) hai.

Aam galti: `at` ke baad ki rows maangna. Shaant tests mein ye hamesha chalta hai, aur lots tabhi khota hai jab run kisi busy minute mein aa jaaye.

**Kinaare par dobara maango aur jo pata hai use hatao; use laangh kar aage mat badho.**
