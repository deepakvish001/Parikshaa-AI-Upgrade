## Samasya

**Baaton ka wo lexicographically sabse bada kram batao jiske chalk numbers ka jod `total` ho.**

```text
Input   Output
5 8     5 4 1 2 3
```

`5 8` me kram 5, 4, 1, 2, 3 hai. Ladka 0, 0, 1, 2 aur 5 likhta hai, jinka jod 8 hai.

## Samasya samjho

- Deewar ka number palde se gayab sabse chhote wazan se ek kam hai.
- Aakhri number hamesha `n` hota hai.
- Gayab baat se bhaari baat abhi kuch nahi badalte.

> **Note:** Sabse chhota total `n` hai (baat 1 aakhir me) aur sabse bada `n(n+1)/2` (seedha kram).

## Hal tak pahuncho

### Example 1: chaar baat aur total 6

n = 4, total = 6 lo. Aakhri number 4 hai, to pehle teen ka jod 2 chahiye. Pehle baat 4: baaki 0, 1, 2 de sakte hain, jo kaafi hai, to use rakho aur 0 likho. Ab baat 3: uske baad baaki zyada se zyada 0 aur 1 dete hain, sirf 1, jabki 2 chahiye. Baat 2 abhi 0 deta hai aur baat 1 ke baad 2, theek 2. To kram 4, 2, 1, 3 hai aur deewar par 0, 0, 2, 4.

**Kyun ye example?** Isse dikhta hai ki agla sabse achha baat na sabse bhaari ho sakta hai na sabse halka.

### Brute force

Har kram sabse bade se neeche aazmao aur numbers jodo. Ye n! kram hain, to 10 baat ke aas paas ruk jaata hai.

### Optimal

Jab tak sirf bhaari baat gaye hain, bache baat `lo..hi` hain, unki ginti `left` hai, aur abhi ka number `run = lo - 1` hai. `hi` rakhne ke baad badhta kram sabse zyada deta hai: `most = (left-1)·run + (left-1)(left-2)/2`. Ye kaafi ho to `hi` lo. `hi` se `e` neeche wala baat theek `e` zyada deta hai, kyunki run uske upar `e` step pehle kood jaata hai. To agar kami `e`, `left - 1` se chhoti hai, `hi - e` sabse bada chalne wala baat hai, aur baaki badhte kram me jaate hain. Warna doosra sabse halka bhi kaafi nahi, to `lo` yahin jaata hai.

## Code likho

Input padho, `heaviestOrder` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:heaviest-first-order-exact-cha-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf do siron me se chunna, total 32 bits me rakhna, ya `n` se chhota total maan lena.

**Sabse bada kram chahiye to har jagah poochho ki baaki abhi kya kar sakte hain.**
