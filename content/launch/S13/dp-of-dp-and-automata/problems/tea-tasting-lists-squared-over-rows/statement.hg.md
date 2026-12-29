**Saari `k^n` rows par `v · v` ka sum batao**, modulo `1000000007`.

- `n` cups ek row me hain, aur har cup me `k` kism ki chai me se ek hai. To `k^n` alag rows hain.
- Taster row par ek baar left se right chalta hai, har cup par peeta hai ya nahi, aur piye hue cups ki kism isi kram me likhta hai. Ye **list** hai. Khaali list bhi chalti hai.
- Do lists same hain jab unme same kism same kram me hon, chahe wo alag cups se aayi hon.
- Ek row ke liye `v` un alag lists ki ginti hai jo us se mil sakti hain. Row `A A B` ke liye lists hain: khaali, `A`, `B`, `AA`, `AB`, `AAB`. To `v = 6`.
- Do tasters same row par chalte hain, dono apne aap, to milkar lists ke `v · v` pairs la sakte hain.

Function `pairsOfLists(n, k)` likho (Python aur C me: `pairs_of_lists`) jo ye number lautaye.
