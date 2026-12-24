`n` villages nahar ke ek tree me judi hain jo village `1` se shuru hota hai. Baaki har village `i` ko paani ek village `p`, yaani uske parent, se milta hai, aur `p < i` hai. Kisi village ka **ilaaka** wo village aur wo saari villages hain jinhe paani us se hokar milta hai.

Har village ka ek balance `w` hai: bachaya hua paani (positive) ya kam pada paani (negative). Ilaaka **aatmanirbhar** hai agar uske balances ka sum `0` ya zyada hai.

District us village par board lagata hai jiska ilaaka aatmanirbhar ho aur village 1 ki taraf **uske upar kisi bhi village** ka ilaaka aatmanirbhar na ho.

**Boards ki ginti batao, aur ye bhi ki kitni villages kisi board ke ilaake me aati hain.**

Function `surplusBoards(n, parent, w)` likho (Python aur C me: `surplus_boards`) jo dono numbers lautaye.
