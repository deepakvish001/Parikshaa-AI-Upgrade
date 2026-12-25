Chai ki auction me `n` cups ek row me rakhe hain, aur har cup me `k` kism ki chai me se ek hai. To `k^n` alag rows hain.

Ek taster row ke saath ek baar chalta hai, left se right. Har cup par wo ya to peeta hai ya nahi. Jo cups usne piye unki kism wo isi kram me likhta hai. Ant me jo likha hai wo uski **list** hai. Khaali list bhi chalti hai. Do lists same hain jab unme same kism same kram me hon, chahe wo alag cups se aayi hon.

Ek row ke liye `v` un alag lists ki ginti hai jo taster usse la sakta hai. Row `A A B` ke liye lists hain: khaali, `A`, `B`, `AA`, `AB`, `AAB`. To `v = 6`.

Do tasters same row par chalte hain, dono apne aap, to milkar wo lists ke `v · v` pairs la sakte hain.

**Saari `k^n` rows par `v · v` ka sum batao**, modulo `1000000007`.

Function `pairsOfLists(n, k)` likho (Python aur C me: `pairs_of_lists`) jo ye number lautaye.
