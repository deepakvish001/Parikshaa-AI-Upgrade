Ek telecom company `n` villages ko serve karti hai jo `n - 1` roads se tree ki shakal me jude hain. Road `i` villages `u` aur `v` ko jodti hai, aur uske saath ek cable daalne ka kharcha `w` rupaye hai. Company apna exchange kisi ek village `r` me banayegi. Har doosre village ko exchange tak apna connection eklaute raaste se chahiye, aur ek cable zyada se zyada `K` connections le jaati hai. To `s` villages wali road ko `s / K` cables chahiye, upar ki taraf round karke.

Government purane ducts muft deti hai: company **exchange se shuru hone wala ek path** chun sakti hai, jo kisi village par do baar na aaye, aur us path ki roads ki kisi cable ka paisa nahi deti. Path khaali bhi ho sakta hai.

**Har village r ke liye batao ki exchange r me ho to sabse kam total kharcha kya hai.**

Function `exchangeCosts(n, K, roads)` likho (Python aur C me: `exchange_costs`) jo `r = 1, 2, ..., n` ke `n` kharche lautaye.
