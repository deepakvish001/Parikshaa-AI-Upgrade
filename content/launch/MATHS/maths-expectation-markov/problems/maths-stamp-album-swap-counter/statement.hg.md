Har stamp packet me `n` designs me se kisi ek ka ek stamp hota hai, har design barabar chance se, independent. Tumhe saare `n` designs chahiye. Jo design pehle se hai uska stamp **spare** hai, aur koi bhi `d` spares dekar **apni pasand ka ek gaayab design** liya ja sakta hai. Jaise hi tumhare designs aur spares se ho sakne wali badliyan milakar `n` tak pahunchte hain, tum kharidna band kar dete ho. Abhi tumhare paas `h` alag designs aur `r` spares hain.

**Aur kitne packets kharidoge, uski expected value batao, modulo `998244353`.** **Expected value** probability wala average hai. Jawab fraction `a / b` hai; `a × b⁻¹ mod 998244353` print karo, jahan `b × b⁻¹ ≡ 1 (mod 998244353)`.

Function `expectedPackets(n, d, h, r)` likho (Python aur C me: `expected_packets`) jo ye number lautaye.
