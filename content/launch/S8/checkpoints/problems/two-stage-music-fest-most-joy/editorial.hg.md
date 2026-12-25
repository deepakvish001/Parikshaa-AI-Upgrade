## Samasya

**Do stages ke beech walk time ke saath, sabse zyada joy wale shows chuno.**

```text
Input       Output
4 5         16
1 0 10 6
2 12 20 5
1 10 18 4
1 20 30 6
```

Stage 1 ke teen show ek ke baad ek aa jaate hain aur 16 dete hain. Pehle show ke baad stage 2 jaana mumkin nahi, kyunki walk 5 minute ka hai aur sirf 2 free hain.

## Samasya samjho

- Same stage ka show usi minute shuru ho sakta hai jab pichhla khatam hua.
- Stage badalne ke liye kam se kam `w` minute ka gap chahiye.
- Input me shows overlap kar sakte hain; Kabir kuch hi chunta hai.

> **Note:** Walk sirf plan ke do lagataar shows ke beech matter karta hai.

## Hal tak pahuncho

### Example 1: maidan ke paar ek lalchane wala show

Stage 1 par 0 se 5 ka show joy 4 aur 6 se 9 ka show joy 3 hai. Stage 2 par 7 se 9 ka show joy 5, aur `w = 2`. Pehle show ke baad Kabir ruk kar 3 le sakta hai, total 7, ya chalkar 7 tak pahunch sakta hai, total 9. Wo chalta hai.

**Kyun ye example?** Isse dikhta hai ki ek hi start time ke liye best plan ko dono stages compare karne padte hain.

### Brute force

Shows ka har set aazmao aur check karo. 40000 shows ke sets kisi computer ke bas ke nahi.

### Optimal

Shows ko end minute se sort karo. Kisi show par khatam hone wala best plan uska joy aur usse pehle kaafi jaldi khatam hone wala best plan hai: same stage par start tak, doosre par start minus `w` tak. Har stage ke end minutes kram me rakho aur har ek ke saath ab tak ka best total. Dono lists me binary search karo, joy jodo, aur result show ke apne stage me daalo.

## Code likho

Input padho, `bestJoy` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-stage-music-fest-most-joy-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: dono stages ki ek hi list rakhna, ya same stage ke show par bhi walk lagana.

**Har tarah ke ending ki alag list search ko aasaan rakhti hai.**
