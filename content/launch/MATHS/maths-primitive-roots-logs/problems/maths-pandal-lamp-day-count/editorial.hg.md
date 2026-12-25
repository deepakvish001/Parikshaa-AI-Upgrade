## Samasya

**Ek range me wo raatein gino jab chuna hua lamp jalta hai.**

```text
Input        Output
1            4
2 4 12 0 8
```

a = 2 aur m = 12 par lamps 1, 2, 4, 8 aur phir 4, 8 baar baar aate hain, to lamp 4 raat 2, 4, 6 aur 8 ko jalta hai.

## Samasya samjho

- Raat `n` ko lamp `a^n mod m` jalta hai.
- `a` aur `m` me common primes ho sakte hain, isliye pehli raatein wapas aana zaroori nahi.
- Range 10^18 tak jaati hai, to sirf repeat hone wali banavat se hi ginti ho sakti hai.

> **Note:** Sirf pehli match wali raat dhoondhne wala solution yahan kaafi nahi.

## Hal tak pahuncho

### Example 1: chhota head aur chhota cycle

a = 3, b = 9, m = 18 aur raat 0 se 7 lo. Lamps 1, 3, 9, 9, 9 aur aage aise hi. Raat 2 ke baad lamp 9 hi rehta hai, to lamp 9 raat 2 se 7 tak jalta hai, yaani 6 raatein.

**Kyun ye example?** Head me do alag lamps hain jo kabhi wapas nahi aate, aur cycle ki length ek hai.

### Brute force

Raat 0 se R tak har raat chalo aur milao. R 10^18 tak hai, ye kabhi khatam nahi hoga.

### Optimal

m ko m1 guna m2 me todo, jahan m1 me wo primes hain jo a ko bhi divide karte hain. m1 me prime power zyada se zyada 2^29 hai, isliye 32 ya usse bade har n par a^n, m1 ke modulo me 0 hai. 32 se chhoti raatein ek ek karke gino. Baad ki raaton me lamp b ke liye b ka m1 ke modulo me 0 hona aur a^n ka m2 ke modulo me b hona zaroori hai. Wahan a ulta ho sakta hai, to powers period T ke saath shuru se repeat hoti hain, jahan T a ka order hai, aur match wale n T ke modulo ek class x0 hain. Lagbhag sqrt(m) steps wala baby step giant step x0 aur T dono deta hai. Phir division se range ke andar class gino.

## Code likho

Input padho, `countNights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-pandal-lamp-day-count-run]]

Time complexity O(sqrt(m)) a case hai aur extra space O(sqrt(m)) hai.

Aam galti: ye maan lena ki sequence raat 0 se hi repeat hoti hai.

**Pehle chhota head kaat do; bacha hua saaf cycle hai jiska base ulta ho sakta hai.**
