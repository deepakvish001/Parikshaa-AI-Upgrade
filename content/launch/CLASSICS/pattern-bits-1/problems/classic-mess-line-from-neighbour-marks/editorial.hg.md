## Samasya

**Har do padosiyon ke XOR se tokens 1 se `n` ki line dobara banao.**

```text
Input     Output
5         3 1 4 5 2
2 5 1 7
```

Line 3 1 4 5 2 me 1 se 5 har token ek baar hai, aur iske padosi theek nishaan 2, 5, 1 aur 7 dete hain.

## Samasya samjho

- `marks[k]` positions `k` aur `k + 1` wale students ka hai.
- 1 se `n` har number line me theek ek baar hai.
- `n` odd hai, isliye nishaanon ki ginti even hai.

> **Note:** Pehla token pata chalte hi baaki sab nikal aate hain, kyunki `x XOR (x XOR y) = y`.

## Hal tak pahuncho

### Example 1: paanch students

Maano nishaan 6, 7, 5, 3 hain. 1 se 5 ka XOR 1 hai. Positions 1 aur 3 ke nishaan 7 aur 3 hain; wo students 2 aur 3, aur students 4 aur 5 ko cover karte hain. To pehla token `1 XOR 7 XOR 3 = 5`. Phir `5 XOR 6 = 3`, `3 XOR 7 = 4`, `4 XOR 5 = 1` aur `1 XOR 3 = 2`.

**Kyun ye example?** Isse dikhta hai ki do istemaal hue nishaan pehle student ko chhodkar sabko cover karte hain.

### Brute force

Pehli jagah ke liye har token try karo, line banao, phir check karo ki 1 se `n` ek baar aaye. Har try me poori line banti hai, to 100000 students par ye arbon steps hain.

### Optimal

Poori line ka XOR 1 se `n` ka XOR hai. `n` odd hai, isliye pehle ke baad ke students padosiyon ke joden me bant jaate hain, aur har joden ka XOR position 1, 3, 5 wala nishaan hai. Un nishaanon ko 1 se `n` ke XOR me XOR karo: pehle ke baad wale sab kat jaate hain aur pehla token bachta hai. Phir nishaanon par aage badho.

## Code likho

Input padho, `restoreLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-mess-line-from-neighbo-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: positions 0, 2, 4 wale nishaan lena. Wo aakhri student ko chhodkar sabko cover karte hain.

**Jab XOR list ko chhupaye, to total se ek element nikaalo, baaki khud khul jaata hai.**
