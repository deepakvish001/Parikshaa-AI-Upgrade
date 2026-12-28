## Samasya

**Diye hue step sizes ke liye aur sabse achhe step ke liye gino ki worst loss kitne steps mein hamesha ke liye neeche aata hai.**

```text
Input           Output
2               1
2 3 0.5         3 1 -1
8 2             1
0.2 0.15 0.25   2 4 -1
1 3 0.2
2
0.25 0.9 1
```

0.2 par dono directions har step mein 0.36 guna rehti hain, aur khadi wali 4 se shuru hoti hai, isliye 3 steps lagte hain. Chhota step 0.15 khadi wali ko behtar sambhalta hai aur sirf 1 step leta hai.

## Samasya samjho

- Sabse bura start sab kuch ek hi direction par rakhta hai, kyunki loss squares ka weighted mean hai.
- Jis direction ka h/2 eps se zyada nahi, wo shaant hai: use step nahi chahiye, par use badhna bhi nahi chahiye.
- eta guna h theek 2 ho to loss hamesha wahi rehta hai, 2 se upar badhta hai.

> **Note:** Isi liye warm-up aur curvature matter karte hain: ek khadi direction sabse bada step tay karti hai, aur samtal wali uski keemat time se chukati hain.

## Hal tak pahuncho

### Example 1: teen directions

Lo h = 9, 1 aur 0.12, eps 0.05, eta 0.1. Shuruaat 4.5, 0.5 aur 0.06 hai. Pehli har step 0.01 guna: 1 step. Doosri 0.81 guna: 11 steps. Teesri 0.976 guna, use 8 chahiye.

**Kyun ye example?** Beech wali direction sabse aakhir mein aati hai, jabki wo na sabse khadi hai na sabse samtal.

### Brute force

Step by step chalao. Count ek billion se upar ho to ye kabhi khatam nahi hota.

### Optimal

Direction i ka loss h/2 guna r^(2k) hai, r = |1 - eta h|, isliye use kam se kam ln(h / 2eps) / (-2 ln r) steps chahiye, aur sabse bada aisa number upar round karke count hai. Best step ke liye k fix karo: direction i r ko t = (2eps / h)^(1/2k) tak maanti hai, isliye eta (1 - t)/h se (1 + t)/h tak hai. Step size tab milta hai jab sabse bada left end sabse chhote right end ke paar na ho. k ke saath har t badhta hai, isliye k par binary search exact hai. Dheemi directions ke liye ln r ko log1p(-eta h) se aur 1 - t ko -expm1(ln t) se lo, warna bade count ke aakhri digits kho jaate hain.

## Code likho

Input padho, `steps_until_low` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n q + n log K) hai aur extra space O(n q) hai.

Aam galti: Best step ke liye 2 / (sabse chhoti + sabse badi) lena. Wo shrink factors ko barabar karta hai, par directions ek jaise loss se shuru nahi hoti.

**Directions mein todo, har ek ko akela solve karo, aur sabse dheemi ko bolne do.**
