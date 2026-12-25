## Samasya

**Saare khaali tiles ko theek `k` band rings se dhakne ke tareeke gino.**

```text
Input   Output
3 3 1   1
...
.#.
...
```

Trapdoor ke aas paas har khaali tile ke theek do khaali padosi hain, to uske dono cables tay hain aur wo ek ring banate hain.

## Samasya samjho

- Har khaali tile ke theek do cables hain, do side wale padosiyon tak.
- Ek tareeka cables ka set hai, to ring ki direction maayne nahi rakhti.
- Ek ring doosre ring ke chaaron taraf ja sakta hai.

> **Note:** Har tile ko do cables dena sirf aadha kaam hai: rings ki ginti is par hai ki wo kaise judte hain.

## Hal tak pahuncho

### Example 1: 4 by 4 floor

Khaali 4 by 4 floor par chaar rings sirf chaar 2 by 2 squares ho sakte hain, to `k = 4` ka jawab 1 hai. `k = 2` ke liye border wala bada ring aur beech me chhota ring ek tareeka hai.

**Kyun ye example?** Frontier par same cable ends hone par bhi farak ho sakta hai ki kaun sa end kisse juda hai, aur usi se tay hota hai ki ring kab band hoga.

### Brute force

Tile dar tile cables banao aur aakhri me rings gino. 10 by 10 floor par bahut zyada coverings hain.

### Optimal

Tile dar tile chalo. Frontier par `w + 1` jagah hain jahan se cable ho chuke hisse se bahar aa sakti hai. Tukde ek doosre ko nahi kaatte, to har end ko left ya right mark karo, brackets ki tarah. Naya tile left aur upar se aane wale end leta hai. Koi na ho to nayi jodi shuru karta hai. Ek ho to use right ya neeche bhejta hai. Alag tukdon ke right aur left end bas jud jaate hain. Ek hi tarah ke do ends judne par ek partner ka mark badalta hai. Jab left end usi tukde ke right end se milta hai, ring band hota hai, to ring count me 1 jodo aur `k` se upar wali states hata do.

## Code likho

Input padho, `countRings` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:exactly-k-light-cable-rings-run]]

Time complexity O(h · w · states · k) hai aur extra space O(states · k) hai.

Aam galti: do left ya do right ends jodte waqt partner ka mark badalna bhool jaana. Phir brackets galat tukdon se match hote hain.

**Jab sirf jodne ka shape maayne rakhta hai, frontier ko brackets me rakho aur events hote waqt gino.**
