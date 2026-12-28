## Samasya

**Darwaza dar darwaza snack suggest karo, linear guess mein anjaan cheez ka bonus jodkar, jabki ratings late aati hain.**

```text
Input               Output
1                   1 2 2 1
4 2 2 0 1.00 1.00   -0.545455 1.363636
2 1 0 3             1.724138 -1.379310
2 0 3 5
2 2 1 0
0 1 3 0
```

Darwaze 2 par 5 paane ke baad snack 2 sabse achha dikhta hai aur darwaze 3 par suggest hota hai, jahan use 0 milta hai. Isse doosre number ka uska guess zero se neeche chala jaata hai, isliye darwaza 4 snack 1 par laut aata hai.

## Samasya samjho

- Har snack ki apni matrix aur apna vector hai.
- Jis darwaze ki slip nahi aayi wo abhi koi nishaan nahi chhodta, isliye uske snack ka bonus bada hi rehta hai.
- Aakhri slips bhi print kiye thetas mein gini jaati hain.

> **Note:** Bonus un directions mein bada hota hai jinme snack kabhi test nahi hua. Ek jaise gharon ki bahut saari slips se bhi robot kisi alag ghar ke baare mein pakka nahi ho jaata.

## Hal tak pahuncho

### Example 1: har ghar ka ek number, ridge 1

Inverse 1 se shuru hota hai. x = 2 aur rating 3 ki slip aati hai: u = 2 aur 1 + x·u = 5, isliye inverse 1 − 4/5 = 0.2 hai, wahi jo 1/(1 + 4) hai. Phir q = 6 aur theta = 1.2. x = 1 wale ghar ke liye score 1.2 + alpha·sqrt(0.2) hai.

**Kyun ye example?** Ek number ho to matrix ek saada number hai, aur update haath se jaancha ja sakta hai.

### Brute force

Har darwaze par har snack ka system dobara banao aur hal karo. 5,000 darwaze aur 10 snacks par purani slips ke sums hi plain Python ke liye bahut zyada hain.

### Optimal

Saare inverses ek (K, d, d) array mein rakho. Darwaze t se pehle sirf darwaze t − 1 − lag ki slip nayi hai: `u` lo, outer product ko `1 + x·u` se bhaag dekar ghatao, `q` mein jodo, aur us theta ko naya karo. Phir `x` se ek product saari chaudaiyan deta hai. Loop ke baad bachi slips andar lo.

## Code likho

Input padho, `tip_run` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T K d^2) hai aur extra space O(K d^2) hai.

Aam galti: Inverse ko diagonal par `1 / ridge` ke bajaye `ridge` se shuru karna. Ridge 1 ho to kisi ko pata nahi chalta.

**Ek slip ek snack ko badalti hai, ek column guna ek row se.**
