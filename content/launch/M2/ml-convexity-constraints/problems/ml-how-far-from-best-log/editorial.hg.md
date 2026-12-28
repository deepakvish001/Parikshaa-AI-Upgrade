## Samasya

**Har saved row ke liye uski cost, ab tak ka sabse achha farsh aur dono ka antar dikhao.**

```text
Input     Output
1         8.500000000 6.375000000 2.125000000
2 2 3 2   7.000000000 6.444444444 0.555555556
4 1       6.500000000 6.500000000 0.000000000
1 0
0 1
0 0
1 0
2 0
```

Row 1 ka miss (3, 1) hai aur choti 13 / 10 = 1.3 par, par column 1 sirf 2 / 3 tak jaane deta hai. Farsh 8.6667 - 2.2222 = 6.4444 hai, aur 7 - 6.4444 = 0.5556.

## Samasya samjho

- `s` 1 se bada ho sakta hai: jo miss bahut chhota hai use kheencha ja sakta hai.
- Running maximum pehli row se shuru hota hai.
- Antar kabhi negative nahi hota, kyunki har farsh har cost se neeche hai.

> **Note:** Kai solvers tab rukte hain jab ye antar chhota ho. Weights ka kam badalna saboot nahi hai, ye number hai.

## Hal tak pahuncho

### Example 1: ek tank, ek reading

y = 6, X = 2, lam = 4, w = 1. Miss 4 hai aur cost 8 + 4 = 12. Column product 8 hai, isliye s zyada se zyada 0.5 hai. Pahadi ki choti 6 · 4 / 16 = 1.5 par hai, isliye s = 0.5 aur z = 2. Farsh 12 - 2 = 10 hai. Sabse achhi cost sach mein 10 hai, w = 2 par.

**Kyun ye example?** Weights abhi galat hon tab bhi farsh bilkul exact ho sakta hai.

### Brute force

Har column se `s` ki range kaato, phir range ko lagbhag 200 baar aadha karo. Seedhe Python mein sabse bade table par sirf products hi 180 million steps lete hain.

### Optimal

`z = s * r` rakhne par har column `|s| * |x_j · r| <= lam` maangta hai, isliye sabse sakht column range deta hai. Farsh `s` mein ek pahadi hai jiski choti `(y · r) / (r · r)` par hai. Pahadi dono taraf girti hai, isliye sabse achha allowed `s` choti hai, range tak clip ki hui. Sab rows do matrix products se ho jaati hain. Running maximum ab tak ka sabse achha farsh deta hai.

## Code likho

Input padho, `gap_log` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(K · n · d) hai aur extra space O(K · (n + d)) hai.

Aam galti: Miss ko hi `z` maan lena. Wo sirf sabse achhe weights ke paas allowed hota hai, usse pehle farsh jhootha hai.

**Ek allowed row farsh saabit karti hai, aur cost minus farsh batata hai ki kitna jeetna baaki hai.**
