## Samasya

**Padded batch mein tags ki poori lines ka loss nikaalo, aur word scores aur step scores ke liye uska gradient.**

```text
Input        Output
1            0.478939
2 2 2        0.058293 0.058293
2 1          -0.174878 0.058293
0.00 0.00    0.116585 -0.116585
1.00 0.00    -0.116585 0.116585
1 0          -0.166667 0.166667
0 -1         0.000000 0.000000
0.00 0.00
0.00 0.00
0.00 0.00
9.00 -9.00
```

Row 0 mein sahi step 1 se 0 ka chance e / 5.718282 = 0.475367 hai. Expected minus sahi -0.524633 hai, aur 3 shabdon par -0.174878.

## Samasya samjho

- Cost poori line ki hoti hai, akele shabdon ki nahi.
- Asli shabdon se bhaag dene par lambe aur chhote batches ki tulna ho sakti hai.
- Padding ka gradient theek 0 hota hai.

> **Note:** `emit` ki har row mein gradient ka jod 0 hai, kyunki hamesha ek tag expected hota hai aur ek sahi.

## Hal tak pahuncho

### Example 1: do shabd, do tags

Saare scores 0 hon aur sahi tags 0, 0. Charon taggings ka chance 1/4 hai. Step 0 se 0 ki ummeed 0.25 baar hai aur wo ek baar aaya: -0.75. Baaki teen steps ko 0.25 milta hai. 2 shabdon par ye -0.375 aur 0.125 hai.

**Kyun ye example?** Sahi step upar kheencha jaata hai aur baaki sab neeche dhakele jaate hain.

### Brute force

Row ki saari taggings likho. 10 tags aur 50 shabdon par ye kabhi khatam nahi hoga.

### Optimal

Saari rows ek saath, baayein se aur daayein se log jod ke saath chalo. Jo row khatam ho gayi wo apna baayan jod rakhti hai, aur uska daayan jod aakhri shabd par 0 se shuru hota hai. Baayan plus daayan tag ke chance deta hai; baayan, step, shabd aur daayan jode ke chance dete hain. Sahi ginti ghatao aur asli shabdon ki ginti se bhaag do.

## Code likho

Input padho, `loss_and_push` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(B · T · K^2) hai aur extra space O(B · T · K) hai.

Aam galti: Tag -1 se array ko index karna. NumPy ise aakhri tag samajhta hai aur koi error nahi deta.

**Dhakka wahi hai jo model ummeed karta hai, minus jo sach mein hua.**
