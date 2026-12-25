## Samasya

**`n` alag heights ke wo orders gino jinme lagataar zyada se zyada `a` rises aur `b` falls hon.**

```text
Input   Output
5 1 1   32
```

`a = b = 1` ho to do rises ya do falls kabhi saath nahi aa sakte, to line zigzag chalti hai. 5 dancers ki aisi 16 lines rise se aur 16 fall se shuru hoti hain.

## Samasya samjho

- Rise ya fall do padosiyon ke beech ka step hai, to `a` rises wali slope me `a + 1` dancers hote hain.
- Dono limits alag hain: ek sirf rises ke liye, doosri sirf falls ke liye.
- Sirf heights ka order matter karta hai, asli numbers nahi.

> **Note:** Asli heights se dancers ek-ek chunoge to used heights ka set rakhna padega, jo exponential hai. Ab tak rakhe dancers ke beech ka rank is se bachata hai.

## Hal tak pahuncho

### Example 1: teen dancers, rises ki limit 1

`n = 3`, `a = 1`, `b = 2` lo. 6 orders me se sirf chhota, beech wala, lamba wali line me do rises lagataar hain. To jawab 5 hai. Table me us line ko 2 rises ki streak chahiye, aur aisi row hai hi nahi.

**Kyun ye example?** Ek limit lagti hai aur doosri nahi, to unhe ulta lagane par tasveer badal jaati hai.

### Brute force

Saare `n!` orders try karo aur chalte hue streaks check karo. 8 dancers ke liye theek hai, 1200 ke liye namumkin.

### Optimal

Dancers right end par jodo. `i` dancers ke baad un `i` me aakhri wale ka rank `r`, aakhri step ki direction aur streak length rakho. Naya dancer 0 se `i` tak koi rank `s` leta hai; rank `s` ya upar wale purane dancers ek upar khisak jaate hain. `r < s` ho to rise hai, warna fall. Fall ke baad rise nayi streak 1 shuru karti hai aur `r < s` wali saari fall rows jodti hai; rise ke baad rise streak `k - 1` ko `k` banati hai. Falls isi ka mirror hain, `r >= s` ke saath. Har nayi row ek running sum hai, to har lambai ka kharch `O(i · (a + b))` hai.

## Code likho

Input padho, `countLines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:dance-line-streak-limits-run]]

Time complexity O(n² · (a + b)) hai aur extra space O(n · (a + b)) hai.

Aam galti: Direction ke bina ek hi streak counter rakhna, ya har naye rank ke liye purane ranks dobara jodna, jisse kaam cubic ho jaata hai.

**Jab sirf order matter kare, to aakhri element ka relative rank rakho aur insertions prefix sums se karo.**
