## Samasya

**Wo positions batao jahan patti aur die ke saare padhe ja sakne wale difference ek hi number hon.**

```text
Input              Output
8 4                2
5 6 3 9 7 8 1 11   1 5
1 2 0 5
```

Position 1 aur 5 par difference barabar hain, 4 aur 6. Baaki har position par do alag difference hain.

## Samasya samjho

- Kisi bhi taraf `0` ho to wo jodi jaanch se bahar hai.
- Gehraai `c` aazaad hai aur position ke saath badalti hai.
- Koi padhi ja sakne wali jodi na ho to position fit hai.

> **Note:** `c` jaanne ki zaroorat hi nahi. Bas ye jaanna hai ki ek hi number saare differences samjha deta hai ya nahi.

## Hal tak pahuncho

### Example 1: ek gap jo gehraai ko do me nahi baant sakta

Patti 3, 4, 9, 8, 9 aur die 1, 2, 0, 4, 5 lo. Differences 2, 2, phir 4, 4 hain. Ginti 4, jod 12 aur squares ka jod 40 hai. 4 guna 40 hai 160 aur 12 ka square 144, to die fit nahi.

**Kyun ye example?** Kate point ke dono taraf akele theek lagte hain, par dono gehraaiyan alag hain.

### Brute force

Har position aazmao aur die ka har point milao. 100000 points ki patti aur uske aadhe die par ye arabon steps hain.

### Optimal

Padhi ja sakne wali jodi ka difference `d` aur aisi jodiyon ki ginti `k` lo. Cauchy-Schwarz se `k · Σd² ≥ (Σd)²`, aur barabari tabhi jab saare `d` barabar hon. Padhe ja sakne wale point ko 1 aur baaki ko 0 likho. Tab `k`, `Σd` aur `Σd²` patti ki ek value aur die ki ek value ke products ke jod hain. Die ko ulta karo to har jod ek polynomial product se padh lo. Chhe products kaafi hain, aur har value modulus se chhoti rehti hai, to jaanch exact hai.

## Code likho

Input padho, `fitPositions` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:mint-die-fits-gold-bar-run]]

Time complexity O((n + m) log(n + m)) hai aur extra space O(n + m) hai.

Aam galti: `k` ke liye die ke padhe ja sakne wale points ki ginti lena, jabki patti ke ghise points use kam karte hain.

**Barabar numbers ka variance zero hota hai, aur variance un jodon se banta hai jo convolution de sakta hai.**
