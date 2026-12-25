## Samasya

**Har chamber ke liye uski branch me barabar mark ka sabse paas wala pair dhoondho.**

```text
Input         Output
6             2 2 -1 -1 -1 -1
5 8 6 2 2 8
1 1 2 2 3
```

Chambers 4 aur 5, chamber 2 ke children hain aur dono ka mark 2 hai, to chamber 2 aur 1 ko 2 milta hai. Doosra pair, chambers 2 aur 6, 3 pipes door hai, behtar nahi.

## Samasya samjho

- `v` ki branch me `v` bhi hai, to pair me `v` khud aa sakta hai.
- Dono chambers alag hone chahiye.
- Kisi chamber ka jawab neeche wale kisi jawab se bada nahi hota.

> **Note:** Marks ek billion tak hain, to unhe map me rakho, array me nahi.

## Hal tak pahuncho

### Example 1: teen barabar mark wali ek line

Line 1-2-3-4 lo jiske marks 7, 7, 1, 7 hain. Akela chamber 4 koi pair nahi deta. Chamber 2 par dono 7 ki doori 2 hai, to jawab 2. Chamber 1 par neeche ka sabse paas wala 7 chamber 2 hai, doori 1.

**Kyun ye example?** Isse dikhta hai ki upar jaate waqt mark ka sirf sabse kam depth wala chamber matter karta hai.

### Brute force

Barabar mark wale har pair ko lekar milne wale chamber tak chalo. 100000 barabar marks par ye billions pairs hain.

### Optimal

Har best pair ke raaste ka ek sabse upar wala chamber hota hai. Branch ke upar sirf har mark ka sabse kam depth wala chamber kaam aa sakta hai. To mark se sabse chhoti depth ka map rakho. Child ka map parent ke map me milao, chhota bade me daalo. Har saanjha mark `d1 + d2 - 2 * depth[p]` deta hai. Children ka best jawab bhi rakho. Entry tabhi hilti hai jab uska map kam se kam dugna hota hai.

## Code likho

Input padho, `shortestPipes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:same-mark-chambers-short-pipe-run]]

Time complexity O(n log^2 n) hai aur extra space O(n log n) hai.

Aam galti: stored depth ko gehri depth se overwrite karna, ya child ka apna jawab kho dena.

**Sirf wahi rakho jo upar ka meeting point istemal kar sake, aur chhote ko bade me milao.**
