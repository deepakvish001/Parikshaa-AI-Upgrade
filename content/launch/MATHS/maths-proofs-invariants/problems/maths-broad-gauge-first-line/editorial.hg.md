## Samasya

**Saare stations ka aisa order do ki pehle broad gauge tracks aayen, phir metre gauge.**

```text
Input   Output
5       1 4 3 5 2
B
MM
BMB
MMBM
```

Order 1 4 3 5 2 me tracks 1-4, 4-3 aur 3-5 broad hain aur sirf aakhri 5-2 metre hai, to wheels ek baar badalte hain.

## Samasya samjho

- `rows[i - 2][j - 1]` station `j` aur `i` ke beech ke track ka gauge hai.
- Har pair ke beech track hai, to koi bhi order chalaya ja sakta hai; matter sirf gauge karta hai.
- Tour ka koi bhi hissa khaali ho sakta hai.

> **Note:** Jawab ek hi nahi hota. Checker koi bhi sahi order maan leta hai.

## Hal tak pahuncho

### Example 1: sahi order me ek station jodna

Maan lo order 1 2 3 hai, track 1-2 broad aur 2-3 metre, to badlaav station 2 par hai. Naya station 4 aata hai. Track 2-4 broad hai to 1 2 4 3 likho: 2-4 B hai, aur 4-3 jo bhi ho, uske baad kuch nahi bigadta. Track 2-4 metre hai to 1 4 2 3 likho.

**Kyun ye example?** Isse dikhta hai ki naya station rakhne ke liye ek track dekhna kaafi hai.

### Brute force

Saare orders try karke jaancho. n factorial orders hote hain, 10 stations ke baad namumkin.

### Optimal

Induction se order banao. Ek station apne aap sahi order hai. Wo index yaad rakho jahan B badal kar M hota hai. Har naye station v ke liye wahan ke station s se track dekho, aur v ko s ke baad (B) ya s ke pehle (M) rakho. Phir index badlo: peeche jodne par wo ek ya do kadam aage jaata hai, aage jodne par ek kadam peeche ja sakta hai.

## Code likho

Input padho, `tourOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-broad-gauge-first-line-run]]

Time complexity O(n^2) hai aur extra space O(n^2) hai.

Aam galti: sahi jagah jodna par badlaav wali jagah ko update karna bhool jaana.

**Kuch hota hai ye saabit karna ho to dikhao ki use ek se kaise badhate hain.**
