## Samasya

**Tags ka wo best raasta dhundo jo BIO rule aur clerk ke har tay tag ko maane, ya batao ki kahan toota.**

```text
Input            Output
2                6.000000
3 1              1 2 0
-1 -1 -1         4.000000
0.00 0.00 0.00   0 0 0
0.00 0.00 1.00
0.00 0.00 0.00
1.00 0.00 5.00
1.00 0.00 3.00
2.00 0.00 0.00
3 1
-1 0 -1
0.00 0.00 0.00
0.00 0.00 1.00
0.00 0.00 0.00
1.00 0.00 5.00
1.00 0.00 3.00
2.00 0.00 0.00
```

Sample 1 mein khula chunaav `2 2 0` hota, jo `I` se shuru hota hai. Best allowed raasta `1 2 0` hai, total 6.

## Samasya samjho

- Pehle word ka koi pichhla padosi nahi, isliye uski alag jaanch chahiye.
- Lock apne word ke saath aas paas ke words ko bhi badalta hai.
- Har akele word ke paas tag ho, tab bhi jawab impossible ho sakta hai.

> **Note:** Raaste ko baad mein theek karna aur allowed raaston mein khojna ek baat nahi. Theek kiya raasta allowed hai, par zaroori nahi ki sabse achha allowed ho.

## Hal tak pahuncho

### Example 1: mehngi marammat

Ek type, har kadam ka score 0. Word 0: `O` 3, `B` 0, `I` 0. Word 1: `O` 0, `B` 1, `I` 4. Khula raasta `O I` allowed nahi. Use `O B` banao to 3 + 1 = 4. `B I` bhi 0 + 4 = 4 deta hai, aur `O O` 3. Agar `I` 5 ho, to `B I` 5 deta hai aur marammat se jeet jaata hai.

**Kyun ye example?** Isse dikhta hai ki ek achha `I` apne pehle wale word ko badal sakta hai.

### Brute force

Allowed raaston ki list har word par kai guna badhti hai, isliye das ek words ke baad ruk jaati hai.

### Optimal

Mana kadmon, mana pehle tags aur lock se hate tags ko score minus infinity do. Tab aam khoj unhe kabhi nahi rakhti, kyunki har asli total usse bada hai. Jab kisi word ke saare totals minus infinity hon, to koi raasta wahan nahi pahunchta, aur wahi pehla aisa word hai.

## Code likho

Input padho, `best_allowed` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · K^2) hai aur extra space O(n · K) hai.

Aam galti: Minus infinity ki jagah bada jurmana lagana. Mazboot scores use bhar sakte hain, aur impossible case mumkin dikhta hai.

**Jawab ki marammat mat karo: khoj se pehle mana raaste band kar do.**
