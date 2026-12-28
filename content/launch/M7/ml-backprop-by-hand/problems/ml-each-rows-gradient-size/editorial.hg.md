## Samasya

**Har akeli row ka gradient naapo, lambe walon ko limit tak chhota karo aur sab rows jodo, har row ka gradient store kiye bina.**

```text
Input     Output
1         1.000000 3.000000
2 1 1.5   0.500000 -0.500000
2 2       0.250000 -0.250000
1 0       -0.250000 0.250000
4 1
0 0
0 0
0 0
0 1
```

Row 2 ka input 4, 1 hai aur scores par gradient 0.5, -0.5: (16 + 1 + 1) · 0.5 = 9, isliye size 3 hai aur wo aadhi hoti hai.

## Samasya samjho

- Ek hi size saari layers aur saare b ko saath mein naapta hai.
- Limit se neeche wali row khinch kar badi nahi hoti.
- Result sum hai, isliye `n` se kuch divide nahi hota.

> **Note:** Row by row limit lagana private training ka dil hai, jahan kisi ek insaan ka data model mein dikhna nahi chahiye.

## Hal tak pahuncho

### Example 1: ek row, ek layer

Maano input 1, 2 hai aur Z par gradient 3, 4. Weights ki table 3, 4 aur 6, 8 hai; squares ka sum 9 + 16 + 36 + 64 = 125. Chhota raasta: (1 + 4) · (9 + 16) = 125. b 25 aur jodta hai, yaani wahi jo (5 + 1) · 25 = 150 deta hai.

**Kyun ye example?** Isme dono raaste saath dikhte hain, aur b aisa input hai jo hamesha 1 hai.

### Brute force

Har row ka poora gradient banao, naapo aur jodo. 20,000 rows ka loop dheema hai, aur sabko rakhne mein 3 GB lagte hain.

### Optimal

Ek row se $W_l$ ka gradient uske input aur $Z_l$ par uske gradient ka outer product hai, isliye uske squares ka sum do sums ka product hai. Ek baar jaana aur aana sab rows ke liye dono de deta hai. Layers par jodo, root lo aur har row ka factor nikaalo. Limit wale sum ke liye dobara chalna nahi padta: inputs ke saath product se pehle $Z_l$ par har row ko uske factor se multiply karo.

## Code likho

Input padho, `calm_gradient` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · P), P the number of all weights, all in matrix products hai aur extra space O(n · units + P) hai.

Aam galti: Ant mein total ko chhota karna. Tab tak ek shor machane wali row baaki sab ko daba chuki hoti hai.

**Do chhoti lists poori table ka size jaanti hain.**
