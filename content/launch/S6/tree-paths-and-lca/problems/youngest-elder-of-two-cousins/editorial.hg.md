## Samasya

**a aur b dono ke upar wala sabse neeche ka member batao.**

```text
Input                     Output
10                        3
1 3 2 4 7 -1 -1 -1 -1 9
4 9
```

Sample 1 me 4 se upar ka raasta 4, 3, 1 hai. 9 se upar ka raasta 9, 7, 3, 1 hai. Dono member 3 par milte hain, aur uske upar sab saajha hai.

## Samasya samjho

- Member khud ke upar bhi gina jaata hai.
- Kisi member ke upar wale log top tak ek hi line banate hain.
- `a` aur `b` ki lines milti hain aur phir saath rehti hain.

> **Note:** Jab `a`, `b` ke upar ho to jawab khud `a` hai. Chadhai ko pehle hi step par rukne ki chhoot honi chahiye.

## Hal tak pahuncho

### Example 1: do branches

`1 2 3 4 5 6 7` lo, a = 5 aur b = 4. 5 ke upar 5, 2, 1 hain: unhe mark karo. 4 se chadho: wo marked nahi, to 2 par jao. 2 marked hai. Jawab 2 hai, aur member 1 bhi saajha hai par upar hai, isliye nahi chahiye.

**Kyun ye example?** Yahan do log saajhe hain, 2 aur 1. Isse dikhta hai ki pehla milne wala hi sahi kyun hai.

### Brute force

10^4 members me se har ek ke liye `a` aur `b` se dobara chadho, phir pass hone walon me sabse gehra chuno. Ek lambi line me ye karib 10^8 steps hain.

### Optimal

Tree par ek walk me har member ka parent note karo. `a` se top tak chadho aur har member mark karo. Phir `b` se chadho aur pehle marked par ruk jao. b ki taraf us se neeche wale `a` ke upar nahi hain, aur uske upar wale zyada unche hain, to wahi sabse neeche ka saajha hai.

## Code likho

Input padho, `commonElder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:youngest-elder-of-two-cousins-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: chadhai `b` ke parent se shuru karna. Agar `b`, `a` ke upar hai to jawab chhoot jaata hai.

**Ek raasta mark karo, doosra chalo, pehle mark par ruko.**
