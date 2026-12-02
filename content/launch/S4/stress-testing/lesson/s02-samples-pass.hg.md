Samples statement samjhaane ke liye chune jaate hain, tumhara code todne ke liye nahi. Wo chhote aur saadharan hote hain. Hidden tests code todne ke liye chune jaate hain: n = 1, saari values barabar, saari values negative, sabse badi values, ties, 0 ya -1 jawab, bahut saare repeats.

Samples pass hone ke baad ke zyaadatar WA bugs inme se ek hote hain:

| bug | example | samples ise kyun chook jaate hain |
|---|---|---|
| galat shuruaati value | `best = 0` jab har value negative ho sakti hai | samples ka jawab positive hai |
| kinaare par off by one | aisa search jo kabhi n nahi lautaata | jawab beech me hai |
| repeats | two pointers jo 1 pair ginte hain jab barabar values zyaada pairs banati hain | sample ki values sab alag hain |
| galat greedy | "sabse chhota pehle lo" | ye 3 samples par chalta hai |
| bhoola hua case | n = 1, ya khaali jawab | kisi sample me ye nahi |
| overflow | `int` me sum | sample ke numbers chhote hain |

Bug dhoondhne ke 3 tareeke hain:

1. **Code dobara padho.** Ye dheema hai, aur tum wo padhte ho jo tumne socha tha, wo nahi jo likha.
2. **Edge cases haath se likho.** Ye achha hai aur hamesha karna chahiye. Par tum sirf wahi test karte ho jo tumne socha, aur bug aksar wahi case hota hai jo tumne nahi socha.
3. **Stress test.** Computer hazaaron cases aazmaata hai, wo bhi jo tumne kabhi socha nahi, aur tumhe sabse chhota todne wala case deta hai.

3rd tareeka 2nd ki jagah nahi leta. Dono use karo: jo kamzor jagah tumhe dikhti hai us par haath ke bane cases, aur jo nahi dikhti unke liye stress test.

> **Note:** Chhote random tests galat logic pakadte hain. Wo dheema solution nahi pakadte, aur overflow bhi kam hi pakadte hain, kyunki chhoti values kabhi overflow nahi hoti. Inke liye sabse badi limits par bhi 1 test chalao, aur time aur jawab ka sign dekho.
