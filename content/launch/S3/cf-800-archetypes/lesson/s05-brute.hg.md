Pehle limits padho. Agar n ≤ 10 hai, ya jawab zyaada se zyaada 10^6 values me se ek hai, to sab kuch aazmaana hi intended solution ho sakta hai, aur ye sabse safe code hai. 2 roop:

1. **Chhota input.** n ≤ 8 par saare 8! = 40320 orders chal jaate hain; n ≤ 20 par saare 2^20, lagbhag 10^6, subsets.
2. **Chhota answer space.** Input bada ho sakta hai, par jawab din ka ek time (1440 options), ek digit, ya 100 tak ka chhota x hai.

Budget lagbhag 10^8 simple steps per second hai: candidates × 1 ko check karne ki cost, aur kai test cases ho to t se guna.

**Hal kiya udaharan 4 (brute force): milti hui ghadi.** Ghadi HH:MM dikhati hai. Sabse kam minute (shayad 0) ruko jab tak ghanton ka digit sum minuton ke digit sum ke barabar na ho jaaye. Haath se: 13:40 me 4 aur 4, to 0 ruko. 23:59 me 5 aur 14, aur 00:00, 1 minute baad milta hai. 19:01 ko digit sum 10 wale minute chahiye; pehla 19 hai, to 18 ruko. Guess: abhi se har minute aazmaao. Ye khatam hoga, iska proof: 00:00 hamesha milta hai aur 1440 minute ke andar aata hai, to har query zyaada se zyaada 1440 baar check karti hai.

**Khud se poochne wala pehla sawaal:** "Kitne candidates hain, aur kya main har ek ko jaldi check kar sakta hoon?"
