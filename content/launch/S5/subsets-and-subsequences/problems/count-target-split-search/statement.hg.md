Gupta ji railway station ke paas mithai ki dukaan chalate hain. Har shaam unki bhatiji Nisha din ka ledger jaanchti hai. Usme rupayon me `n` entries hain: sale ek positive number hai, refund ya nuksaan ek negative number hai, aur cancel hua bill `0` hai.

Aaj raat cash box ledger se mel nahi kha raha: farak theek `k` rupaye ka hai. Nisha ko lagta hai ki entries ka koi group chhoot gaya. Usse dhoondhne se pehle wo jaanna chahti hai ki kitne groups ye farak samjha sakte hain.

Ek **group** entries ka koi bhi subset hai: entries ki koi bhi pasand, har entry zyada se zyada ek baar. Do groups alag hain agar wo alag entries chunte hain, chahe unke numbers barabar hon. Khaali group (koi entry nahi) ka sum `0` hai, isliye `k = 0` par wo gina jaata hai.

**Print karo ki entries ke kitne groups ka sum theek `k` hai.**

Ek function `countTarget(a, k)` likho (Python aur C me: `count_target`). `n` 40 tak hai, to `2^40 ≈ 1.1 · 10^12` tak groups hain, ek-ek karke aazmane ke liye bahut zyada. Isliye ledger ko do halves me todo:

- ek recursive function `collectSums(a, i, end, sum, out)` likho (Python aur C me: `collect_sums`) jo `a[i..end-1]` me se har entry ko pick ya skip kare aur us half ke har subset ka sum rakhe, khaali subset ka bhi;
- har group left half ka ek hissa plus right half ka ek hissa hai, to har left sum `s` ke liye un right sums ko gino jo `k - s` ke barabar hain.

Jawab `2^40` jitna bada ho sakta hai, aur sums `4 · 10^10` tak ja sakte hain: 64-bit integers lo (C++ aur C me `long long`, Java me `long`).
