School fest se pehle Saraswati Vidya Mandir me ek afwaah fail rahi hai. Ye `n` students ke ek group se shuru hoti hai. Jab bhi kisi group me kam se kam `2` students hon, wo do chhote groups me **toot** jaata hai:

- ek group `floor(n / 2)` students ka, aur
- ek group `floor(n / 3)` students ka.

Yahan `floor` neeche ki taraf round karta hai, to `7` ka group `3` aur `2` me tootta hai. Har todne par kuch students chhoot jaate hain, aur ye theek hai. `0` ya `1` students ka group aur nahi toot sakta: wo ruk jaata hai aur use **leaf** kehte hain.

Agar tum har group banao aur har group ko uske do hisson se jodo, to ek tree milta hai. **Har shuruaati size `n` ke liye is tree ke leaves ki ginti print karo.** Agar `n` `1` hai, to shuruaati group khud hi akela leaf hai, to jawab `1` hai.

Ise ek recursive function `countLeaves(n)` se likho (Python aur C me: `count_leaves`). Chhoti calls par bharosa karo: agar `countLeaves` do hisson ke liye pehle se kaam karta hai, to poore group ka jawab kaise milega?
