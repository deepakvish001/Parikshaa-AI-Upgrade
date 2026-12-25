## Samasya

**Poore blocks ke flips ke baad shelf par k-va accession number batao.**

```text
Input   Output
10 6    7
1 3 6   5
2 3     10
1 5 8   -1
2 3
2 6
2 7
```

Kitabein 3 se 6 chali jaati hain, to shelf ki teesri kitab 7 hai. 5 se 8 flip karne par 5 aur 6 wapas aate hain aur 7 aur 8 bahar jaate hain. Ab teesri kitab 5 hai, chhathi 10, aur saatvi koi nahi.

## Samasya samjho

- Flip block ki har kitab badalta hai, uski haalat chahe jo ho.
- Ginti k un kitabon par hai jo abhi shelf par hain.
- n ek billion tak ho sakta hai, to har kitab ka flag namumkin hai.

> **Note:** Ek hi block ke do flips ek doosre ko kaat dete hain.

## Hal tak pahuncho

### Example 1: aath kitabon ki shelf

1 se 4 flip karo, phir 3 se 3. Pehla flip poora left half cover karta hai, to us node par mark lagta hai aur usme 0 kitabein hain. Doosra uske neeche jaata hai: kitab 3 ka leaf 0 ho jaata hai. Children ke hisaab se half me 3 kitabein hain, aur uska apna mark ise 4 - 3 = 1 bana deta hai. Wahi ek kitab number 3 hai.

**Kyun ye example?** Isse dikhta hai ki marked parent apne children ki baat ulti kar deta hai, mark neeche bheje bina.

### Brute force

n ek billion ho to har kitab ka flag shuru hi nahi ho sakta. Uniform tukdon ki list chalti hai, par har event saare tukdon par chalta hai, yaani quadratic.

### Optimal

Har event sirf do borders batata hai, to zyada tar line bade uniform blocks me rehti hai. 1 se n par tree banao aur child tabhi banao jab flip ko usme jaana ho. Har node rakhta hai ki uski kitni kitabein shelf par hain, apne aur neeche ke marks gin kar, upar ke nahi. Poora node cover karne wala flip mark toggle karta hai aur count ko length minus count karta hai. Parent children ke jod se banta hai, marked ho to ulta. k-vi kitab ke liye utarte waqt paar kiye marks ki parity rakho; odd ho to left child ki ginti uski length minus stored ginti hai. Gayab child me parity se pehle har kitab shelf par hai.

## Code likho

Input padho, `kthOnShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kth-book-on-shelf-after-block-run]]

Time complexity O(q log n) hai aur extra space O(q log n) hai.

Aam galti: children se parent banate waqt uska mark bhool jaana.

**Flip apna hi ulta hai, isliye mark wahin reh sakta hai aur sirf uski parity ko chalna padta hai.**
