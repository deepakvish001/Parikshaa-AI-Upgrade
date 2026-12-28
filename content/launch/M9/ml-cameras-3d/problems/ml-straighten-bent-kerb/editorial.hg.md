## Samasya

**Bahut saare pixels ke liye lens ka mod hatao, aur batao ki har ek ne kitne steps liye aur jawab kitna achha hai.**

```text
Input           Output
1               153.993803 50.000000 2 7.110377
2 2 0.001       50.000000 50.000000 1 0.000000
100 100 50 50
0.25 0 0 0 0
175 50
50 50
```

Pixel 1 `most` = 2 par rukta hai aur gap 7.11 pixels hai; pixel 2 centre hai aur use ek step chahiye.

## Samasya samjho

- Mod lens coordinates mein nikalta hai, pixels mein nahi.
- Lens ke numbers k1, k2, p1, p2, k3 ke order mein aate hain.
- Jo step kaafi chhota nikla wo bhi gina jaata hai, aur uski values rakhi jaati hain.

> **Note:** Gap ko asli jawab nahi chahiye. Wo bas poochta hai ki jawab phir se mudne par dekhe hue pixel par girta hai ya nahi.

## Hal tak pahuncho

### Example 1: x_b = 0.5, sirf k1 = 0.4

0.5 se shuru: g = 1.1, x = 0.4545. Phir g = 1.0826, x = 0.4618. Phir g = 1.0853, x = 0.4607. Badlaav 0.0455, 0.0073 aur 0.0011 hain. Jaanch: 0.4607 · 1.0849 = 0.4998, 0.5 ke paas.

**Kyun ye example?** Har badlaav pichhle ka lagbhag chhatha hissa hai, isliye kuch hi steps kaafi hain.

### Brute force

Seedhe loop mein ek ek pixel lena sahi hai. 15,000 pixels aur har ek ke 50 steps par ye dheeme Python mein formula ke 750,000 round tak hain.

### Optimal

Agar asli point par mod pata hota to ek division use hata deta. Guess sach ke paas hai, isliye uska mod lagbhag sahi hai, aur naya guess aur paas aata hai. Saari rows par ek saath karo aur chal rahi rows ke numbers rakho, taaki theher chuka pixel phir na chhua jaaye.

## Code likho

Input padho, `straighten_kerb` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · most) hai aur extra space O(n) hai.

Aam galti: Saare pixels ke theherne tak loop chalana. Tab jaldi theherne wale aage chalte rehte hain aur zyada steps batate hain.

**Apne sabse achhe guess ka mod hatao, aur phir guess karo.**
