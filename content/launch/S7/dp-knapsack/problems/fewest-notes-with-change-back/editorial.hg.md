## Samasya

**Diye aur wapas aaye notes milakar sabse kam ginti batao, taaki diya minus wapas `x` ho.**

```text
Input    Output
3 9      2
1 5 10
```

10 ka note aur 1 rupaya wapas, sirf 2 notes me 9. Seedha 9 dene me 5 + 1 + 1 + 1 + 1 lagte.

## Samasya samjho

- Dono taraf wahi note values hain.
- Wapas aaya note bhi ginti me aata hai.
- Koi mix `x` na de to -1.

> **Note:** Seedhi coin table kaafi nahi, kyunki best payment me zyada dekar paise wapas liye ja sakte hain.

## Hal tak pahuncho

### Example 1: 8 aur 3 ke notes, raqam 5

Sirf dene se 5 kabhi nahi banta. Wapsi kuch nahi: 5 impossible hai. Wapsi 3: 8 do, yaani ek note aur ek note wapas, to 2 notes. Yahi jawab hai.

**Kyun ye example?** Chutte ke bina payment hota hi nahi, par chutte ke saath do notes me ho jaata hai.

### Brute force

Net raqam par ek ek note karke search karo, use minus `V` aur `x + V` ke beech rakho, `V` sabse bada note hai. Ye sahi hai, kyunki notes is range me rehne wale order me lagaye ja sakte hain.

### Optimal

Maano `r` rupaye wapas aate hain. Tab Kavya `x + r` deti hai, aur best ginti `fewest[x + r] + fewest[r]` hai. Kisi best payment me `r` zyada se zyada `V²` hota hai: agar dono taraf `V` ya zyada notes hon to dono me se barabar sum wale group hata sakte hain. Isliye table `x + V²` tak banao aur har `r` try karo.

## Code likho

Input padho, `fewestNotes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:fewest-notes-with-change-back-run]]

Time complexity O(n · (x + V²)) hai aur extra space O(x + V²) hai.

Aam galti: sabzi wale ko sirf ek note wapas karne dena, ya table `x` tak rokna. Dono zyada chutte wale payments chhod dete hain.

**Do-taraf payment do ek-taraf tables hain jo wapsi ki raqam se judi hain.**
