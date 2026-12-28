## Samasya

**Texts ki jodiyon ko unke word vectors ki nazdeeki se score do, rare words ko zyada wazan ke saath, aur scores ko logon ke marks se milao.**

```text
Input   Output
1       0.746667 0.496887 0.000000 0.998967
4 2 3
2 0
0 1
3 4
0 0
2 0 1
1 2
1 0
2 1 2
2 1 2
0
9 6 1
```

Pehli do jodiyon ke scores 0.746667 aur 0.496887 hain, khaali wali ka 0. Logon ne 9, 6 aur 1 diye, yaani wahi kram, isliye correlation 1 ke paas hai.

## Samasya samjho

- Recall poochhta hai ki original ke har word ka saathi hai ya nahi; precision yahi naye text ke har word ke liye poochhta hai.
- Ek word kai words ka saathi ho sakta hai.
- Wazan sirf originals se aate hain, aur har original ek word ko ek baar ginta hai.

> **Note:** Ulte matlab wale vectors bhi aksar ek jaisi disha mein hote hain, kyunki `early` aur `late` ek jaisi jagahon par aate hain. Isliye bada score ishaara hai, saboot nahi, aur logon se jaanch zaroori hai.

## Hal tak pahuncho

### Example 1: ghaat par naav

Ek taraf do words hain, wazan 2 aur 1. Unke sabse achhe cosines 0.9 aur 0.3 hain. Wazan wala mean (1.8 + 0.3) / 3 = 0.7 hai. Doosri taraf 0.5 mile, to F = 0.7 / 1.2 = 0.583333.

**Kyun ye example?** Rare word ka saathi achha mila, isliye result seedhe mean 0.6 se upar hai.

### Brute force

Ek text ke har word ka doosre text ke har word ke saath cosine nikalo. 2000 words aur 64 numbers wale do texts ko 256 million products chahiye, aur har jodi ke liye phir se.

### Optimal

Words sirf V hain, isliye lambai 1 wale vectors ka apne transpose ke saath ek product saare cosines rakhta hai. Ek jodi is table ka ek block hai. Uske row maximum recall dete hain aur column maximum precision. Word number se uthaye wazan copies ko sahi ginte hain.

## Code likho

Input padho, `meaning_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(V^2 · d + sum of |x| · |y|) hai aur extra space O(V^2) hai.

Aam galti: Dono maximum ek hi axis par lena. Barabar lambai ke texts mein shapes theek baith jaate hain aur koi warning nahi aati.

**Cosines ki ek table, saathi dhoondne ki do dishayen, aur aakhri faisla logon ka.**
