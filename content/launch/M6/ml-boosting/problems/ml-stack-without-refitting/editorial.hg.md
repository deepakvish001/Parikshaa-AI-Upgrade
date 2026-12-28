## Samasya

**Chhupe gaon ke andaazon se ridge models ka sabse accha mix dhoondho, har gaon ke liye model train kiye bina.**

```text
Input         Output
1             4.472136 5.338539
4 1 2 2 1 2   1.000000 0.000000
2.0 6.0       8.000000
1.0 4.0 0
1.0 6.0 1
1.0 4.0 0
1.0 10.0 1
2.0
```

Pehla salahkaar 0, 4, 0 aur 8 se chookta hai, doosra 2, 5, 2 aur 9 se. Doosre ke saath koi bhi mix kharab hai, isliye weights 1 aur 0 hain.

## Samasya samjho

- Poora gaon ek saath chhupta hai, ek khet nahi.
- Weights imaandaar andaazon se bante hain; final jawab saari rows par train hue salahkaaron se.
- Weights kabhi negative nahi hote aur unka sum 1 hai.

> **Note:** Jo rows salahkaar dekh chuka hai unke andaaze hamesha sabse kam saavdhan wale ko jitate hain. Unse bane weights bekaar hain.

## Hal tak pahuncho

### Example 1: ek khet wala gaon

Do khet x = 1, yields 4 aur 10, λ = 1. Dono par train: 14 / 3, to pehla error 4 - 14/3 = -2/3. H ka uska block 1/3 hai, aur -2/3 / (1 - 1/3) = -1. Sirf doosre khet par training 10 / 2 = 5 deti hai, error phir -1.

**Kyun ye example?** Numbers itne chhote hain ki dono raaste milte dikhte hain.

### Brute force

Har gaon aur salahkaar ke liye phir se train karo. 400 gaon par ye 400 tak unknowns wale 2400 systems hain, har ek lagbhag saari rows jodne ke baad.

### Optimal

Gaon v ki yields ki jagah uske imaandaar andaaze f rakho. Tab saari rows par training wahi salahkaar deti hai, isliye f = (Hy) at v + H_vv (f - y_v). e = y_v - f aur r = y - Hy lein to ye (I - H_vv) e = r_v hai. X ki ek SVD har λ ke liye H deti hai. Sum 1 wale weights mein mix ka error errors E ka mix hai, isliye positive weights ka har set S aazmao: w, S par (EᵀE + μI) z = 1 ke hal z ke anupaat mein hai, aur bina negative value wala sabse accha set jeetta hai.

## Code likho

Input padho, `blend_advisers` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · d · min(n, d) + B · Σ m_v^3 + 2^B · B^3) hai aur extra space O(n · d) hai.

Aam galti: 1 - h_ii se divide karna. Isse ek khet chhupta hai, par uska gaon tab bhi sikhata hai.

**Ek training har us training ka jawab jaanti hai jismein ek group chhoda gaya ho.**
