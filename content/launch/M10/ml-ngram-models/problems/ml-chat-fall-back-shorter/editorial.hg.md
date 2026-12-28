## Samasya

**Har dikhe hue pair se thoda lo aur unseen shabdon ko do, aur har row ko 1 par rakho.**

```text
Input          Output
1              0.62500000 0.83333333
3 4 5 0.5000   0.16666667 0.83333333
4 3 2 1        0.08333333 0.83333333
3 1 0 0        0.25000000 0.00000000
1 1 1 1        0.30000000 1.00000000
0 0 0 0
0 0
0 2
0 3
1 2
2 1
```

Row 0 mein chaar pairs aur do seen shabd hain, isliye 0.25 liya jaata hai; shabd 2 shabd 3 se dugna aam hai aur use dugna milta hai.

## Samasya samjho

- `C` ki row ek pichhla shabd hai, column agla shabd hai.
- `u` sirf ye tay karta hai ki unseen shabd liya hua hissa kaise baantein.
- $\alpha$ ek factor hai, probability nahi; wo 1 se kaafi upar ho sakta hai.

> **Note:** Aam shabd bhi kuch shabdon ke baad kharab guess ho sakta hai. Ye model sirf un shabdon ki madad karta hai jo row mein nahi dikhe.

## Hal tak pahuncho

### Example 1: ek khaali jagah wali row

Shares 0.5, 0.3, 0.2 aur counts `0 6 2`, $d = 0.4$. $T = 8$, do seen shabd. Liya gaya: 0.8/8 = 0.1. Akela unseen shabd 0 hai, share 0.5, isliye $\alpha = 0.2$. Row hai 0.1, 0.7, 0.2.

**Kyun ye example?** Akele lene wale ko poora 0.1 milta hai, jabki uska seedha share sirf 0.5 hai. $R$ se bhaag kiye bina use 0.05 milta aur row mein 0.05 kam rehta.

### Brute force

200,000 cells ek ek karke bharo. Steps wahi hain, par har ek Python ka step hai, isliye kai guna dheema hai.

### Optimal

Mask `C == 0` lene walon ko dikhata hai. Shares ke saath uska product saari rows ka $R$ ek saath deta hai, aur baaki cells ginne se $k$ milta hai. Inse $\alpha$ aur dono tarah ke cells bante hain. $T = 0$ ya $R = 0$ wali rows pehle sambhaalo, taaki 0 se bhaag na ho.

## Code likho

Input padho, `fall_back_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(H * V) hai aur extra space O(H * V) hai.

Aam galti: Us row mein bhi discount lena jahan saare shabd dikhe hain. Wo hissa kisi ko nahi milta aur row ka sum 1 se kam ho jaata hai.

**Jitna lo utna hi do, har row mein alag se.**
