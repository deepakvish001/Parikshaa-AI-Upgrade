## Samasya

**Kam se kam `P` plates sabse kam paise me lo, aur aise chunavon me sabse zyada plates.**

```text
Input   Output
4 10    80 11
6 50
5 40
4 30
7 50
```

Pack 6 aur 4 se 80 me 10 plates. Pack 7 aur 4 se 80 me 11 plates. Paisa barabar hai, to 11 jeetta hai.

## Samasya samjho

- Har pack ek baar khareeda jaata hai ya bilkul nahi.
- `P` se zyada plates chalti hain.
- Pehle paisa dekha jaata hai, plates uske baad.

> **Note:** Target neeche ki seema hai, upar ki nahi.

## Hal tak pahuncho

### Example 1: ek bada pack jo target paar karta hai

P = 8 lo aur packs (4 plates, 30), (4 plates, 30), (11 plates, 50). Do chhote packs 60 me theek 8 dete hain. Bada pack akela 50 me 11 deta hai, to wo dono hisaab se behtar hai.

**Kyun ye example?** Theek P par rukne wali table 11 ko kabhi dekhti hi nahi.

### Brute force

Packs ka har set try karo, kam se kam P plates wale rakho aur compare karo. 100 packs ke 2^100 sets hote hain, jo namumkin hai.

### Optimal

`low[t]` theek `t` plates wale set ki sabse kam cost hai. Har pack ise bade `t` se chhote ki taraf update karta hai, taaki wo ek hi baar lage. Har cost positive hai, isliye sabse saste set me koi faltu pack nahi hota. To uska total `P` plus sabse bade pack se kam hai, yaani zyada se zyada 20000. Saare packs ke baad `t` ko `P` se us top tak dekho. Sabse chhoti cost rakho, aur cost barabar ho to aage wala total lo. Kaam karib 20 lakh steps hai.

## Code likho

Input padho, `cheapestFeast` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:feast-packs-at-least-enough-pl-run]]

Time complexity O(n · (P + m)), m is the largest pack hai aur extra space O(P + m) hai.

Aam galti: har total ko `P` par rok dena. Paisa mil jaata hai par asli plates kho jaati hain.

**"Kam se kam" wale sawaal me pehle socho jawab target se kitna aage ja sakta hai, phir utni table bharo.**
