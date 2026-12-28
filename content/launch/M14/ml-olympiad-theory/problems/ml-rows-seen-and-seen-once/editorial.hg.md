## Samasya

**m draws ke saare bags par average nikalo: kitni rows kabhi bhi uthin, aur kitni theek ek baar.**

```text
Input   Output
2       1.500000000e+00 1.000000000e+00
1 2     2.031250000e+00 1.218750000e+00
2
1
2 3
1 2
2 1
```

Case 2 mein bhaari row teeno draws mein chhoot jaane ka chance 0.125 hai aur har halki row ka 0.421875, isliye D 0.875 plus do baar 0.578125 hai.

## Samasya samjho

- `c[i]` alag rows ginta hai, isliye ek row ka chance `c * w` ke sum se banta hai.
- Weight 0 wali rows kisi number mein kuch nahi jodti.
- Ek hi possible row ho to chance 1 hai, aur 1 - p ka logarithm hota hi nahi.

> **Note:** Weights barabar hon aur m rows ki ginti jitna ho, to 63.2 percent dikhti hain. Yahi random forest ka mashhoor out-of-bag tihaai hai; uneven weights aur zyada chhodte hain.

## Hal tak pahuncho

### Example 1: teen draws, do rows

Weights 3 aur 1, m = 3. Rows ke chhootne ke chances 0.25^3 = 0.015625 aur 0.75^3 = 0.421875 hain, isliye D = 1.5625. Ek baar: 3 * 0.75 * 0.0625 + 3 * 0.25 * 0.5625 = 0.5625, isliye S = 0.5625.

**Kyun ye example?** Jaanch lo: do rows aur teen draws mein ya to dono dikhti hain, aur tab ek theek ek baar, ya sirf ek dikhti hai. Isliye D - 1 aur S barabar hone chahiye, aur hain.

### Brute force

Har number ke 80 digits rakho. Sahi hai, par dheema, aur training loop mein koi ise nahi chahta.

### Optimal

Har row ko ek switch do jo uthne par 1 ho. Switches ek doosre par depend karte hain, phir bhi unke sum ka average unke averages ka sum hai. Isse 1 - (1-p)^m milta hai, aur isi tarah m p (1-p)^(m-1), kyunki m mein se koi bhi draw wo hit ho sakta hai. L = log1p(-p) ho to pehla -expm1(mL) hai aur doosra m p exp((m-1)L), dono p = 1e-18 par bhi aakhri digits tak sahi.

## Code likho

Input padho, `rows_seen` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(g) hai aur extra space O(g) hai.

Aam galti: Chhote p ke liye 1 - p likh dena. Float mein 16 digits hain, isliye 1 - 1e-17 bas 1 hai aur row gayab ho jaati hai.

**Events uljhe hon tab bhi averages judte hain; phir chhote numbers ko bade 1 se bachao.**
