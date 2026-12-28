## Samasya

**Har pixel ki ray ko naram rangeen golon ke paar follow karo aur rang, opacity aur mean depth batao.**

```text
Input                     Output
1                         0.632121 0.000000 0.367879 0.632121 0.877541
2 2 1 0 2                 0.713495 0.000000 0.286505 0.713495 0.848645
100 100 50 50
1 0 0
0 1 0
0 0 1
0 0 0
0 0 1
0 0 0 1000000 0.5 1 0 0
50 50
125 50
```

Density 0.5 aur length 1 par slab apni light ka 0.393469 rokta hai. Doosre slab ko sirf bachi hui 0.606531 milti hai, isliye wo poori light ka 0.238651 rokta hai.

## Samasya samjho

- Slabs depth se kaate gaye hain, isliye har pixel ke liye motai barabar hai.
- Bina dhund wali jagah ka rang maayne nahi rakhta: uska weight 0 hai.
- Weights aur sab paar karne wali light ka jod 1 hai.

> **Note:** Ye sum har gole mein smooth hai, isliye model sirf photos se train ho sakta hai: range hue pixel ko asli se milao aur slope wapas bhejo.

## Hal tak pahuncho

### Example 1: do patli chadarein

Do slabs apne tak pahunchi light ka 0.5 aur 0.8 rokte hain, depth 1 aur 3 par. Weights 0.5 aur 0.5 · 0.8 = 0.4 hain, opacity 0.9. Mean depth (0.5 + 1.2) / 0.9 = 1.889 hai.

**Kyun ye example?** Isse dikhta hai ki peeche ka ghana slab bhi aage ke patle slab se kam weight pa sakta hai.

### Brute force

Har ray ko slab dar slab follow karo aur har gole se poochho. Saade loop mein paanch million exponentials bahut time lete hain.

### Optimal

Depth 1 par pixel ka kadam $d = R^\top ((u - c_x)/f_x, (v - c_y)/f_y, 1)$ hai aur saari jagah $C + z\,d$ hain. Saari jagah ke liye gole ek saath jodo. $\tau = \sigma \ell$ aur $\ell = h\,\|d\|$ ke saath, slab $i$ ke saamne ki light $e$ ki power minus pehle ke $\tau$ ka sum hai.

## Code likho

Input padho, `paint_pixels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · slabs · b) hai aur extra space O(n · slabs) hai.

Aam galti: Slab ki motai ko hi usme ray ki lambai maan lena. Photo ke beech mein koi farq nahi dikhta; kinare par dhund zyada patli ho jaati hai.

**Weight wo light hai jo slab rokta hai, us light mein se jo pehle ke slabs ne aane di.**
