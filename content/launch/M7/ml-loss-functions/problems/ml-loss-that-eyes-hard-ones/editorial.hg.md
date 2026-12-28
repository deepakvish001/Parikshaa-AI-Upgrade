## Samasya

**Aisa haan ya na wala loss nikaalo jo aasaan frames ko dheema kare, aur har logit ke liye uska slope bhi.**

```text
Input         Output
1             0.17328680
2 2.00 0.25   -0.07457170 0.22371510
0.000 0.000
1 0
```

Dono frames chance 0.5 par hain. Girte baton ka factor 0.25 hai aur khaali frame ka 0.75, isliye doosra slope pehle ka teen guna hai, ulte sign ke saath.

## Samasya samjho

- $r$ sahi jawab ka chance hai, wo jo bhi ho.
- `share` girte baton walon ka hai, `1 - share` baaki ka.
- Divisor sirf girte baton wale frames ginta hai, aur kabhi 0 nahi hota.

> **Note:** 0.95 par 1000 aasaan aur 0.1 par 20 mushkil frames ho, to plain loss ka lagbhag aadha aasaan frames se aata hai. Power 2 par wo ek percent se kam hain.

## Hal tak pahuncho

### Example 1: ek frame, power 1

z = 0, y = 1, focus 1, share 0.5 lo. Cost 0.5 · 0.5 · 0.6931 = 0.1733 hai. Slope -0.5 · 0.5 · (0.5 + 1 · 0.5 · 0.6931) = -0.2116 hai.

**Kyun ye example?** Doosre term ke bina ye -0.125 hota, aisi galti jo loss ki kisi picture mein nahi dikhti.

### Brute force

Plain Python mein frame by frame jao, har sach ke liye alag branch ke saath. Ye chalta hai, lekin har step par 40,000 frames training ko ghaseet dete hain.

### Optimal

$m$ wo logit hai jo aise ghumaya gaya hai ki upar matlab sahi. Tab $-\log r = \log(1 + \exp(-m))$ aur $-\log(1 - r) = \log(1 + \exp(m))$, aur `logaddexp` dono bina overflow ke deta hai. Factor `focus` guna doosre log ka `exp` hai. Product rule $m$ ke liye slope deta hai: minus factor guna $(1 - r) + g \cdot r \cdot (-\log r)$. $z$ par wapas aane ke liye side se guna karo.

## Code likho

Input padho, `hard_first_loss` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Power ka slope $g (1 - r)^{g-1}$ likhna aur baad mein $1 - r$ se divide karna. Bahut sure frame par ye 0 bata 0 hai.

**Aasaan walon ko dheema karo, aur yaad rakho ki knob bhi logit ke saath ghoomta hai.**
