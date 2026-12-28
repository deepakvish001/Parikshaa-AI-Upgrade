## Samasya

**Naam se di gayi activation ki value aur slope har score par do, 1000 jaise score par bhi.**

```text
Input                   Output
2                       -0.200000 0.000000 3.000000
leaky 0.10 3            0.100000 0.100000 1.000000
-2.0000 0.0000 3.0000   -1.264241 5.000000
elu 2.00 2              0.735759 1.000000
-1.0000 5.0000
```

Leaky -2 ko 0.1 se guna karta hai aur 3 ko waisa hi rakhta hai. 0 par wo left wala slope 0.1 leta hai.

## Samasya samjho

- Number `a` sirf `leaky` aur `elu` ke kaam ka hai.
- Theek 0 par in dono ka slope `a` hai.
- `gelu` aur `silu` ke slopes negative ya 1 se thode upar bhi ho sakte hain.

> **Note:** Training weights ko slopes se hilati hai. Left side par slope 0 na ho to negative score wala neuron bhi seekh sakta hai.

## Hal tak pahuncho

### Example 1: softplus 3 par

e ki power 3 barabar 20.0855, isliye value 21.0855 ka log hai, yaani 3.0486. Doosri form 3 plus 1.0498 ka log deti hai, yaani 3 + 0.0486. Slope 20.0855 / 21.0855 = 0.9526 hai.

**Kyun ye example?** Chhote score par dono forms barabar hain, par 1000 par sirf doosri kaam karti hai.

### Brute force

Scores ek ek karke lo, sign se formula chuno aur math module lagao. Ye sahi hai, par lambe arrays par Python mein dheema.

### Optimal

Har value aur slope ko poore array par ek formula ki tarah likho. Product rule `gelu` aur `silu` ke slopes deta hai; `softplus` ka slope sigmoid hai. Har power 1 ya usse kam rakho: `elu` ke liye z aur 0 mein se chhota lo, aur `softplus` ke liye z ke size ka minus.

## Code likho

Input padho, `bend` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `softplus` ko seedha 1 plus e ki power z ka log likhna. 1000 par power infinity hai, jabki sahi jawab bas 1000 hai.

**Slope kaagaz par nikalo, phir formula aise likho ki koi power badh na sake.**
