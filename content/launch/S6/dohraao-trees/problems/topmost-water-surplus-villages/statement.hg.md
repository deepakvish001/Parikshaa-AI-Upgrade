**Boards ki ginti batao, aur ye bhi ki kitni villages kisi board ke ilaake me aati hain.**

- `n` villages nahar ka tree hain jo village `1` se shuru hota hai. Baaki har village `i` ko paani apne parent `p` se milta hai, aur `p < i`.
- Village ka **ilaaka** wo village aur wo saari villages hain jinhe paani us se hokar milta hai.
- Har village ka balance `w` hai: bachaya (positive) ya kam pada (negative) paani. Ilaaka **aatmanirbhar** hai agar uske balances ka sum `0` ya zyada ho.
- Board us village par lagta hai jiska ilaaka aatmanirbhar ho aur village 1 ki taraf **uske upar kisi bhi village** ka ilaaka aatmanirbhar na ho.

`surplusBoards(n, parent, w)` likho (Python aur C me: `surplus_boards`) jo dono numbers lautaye.
