## Samasya

**Sabse sasta raasta nikaalo jab har disha badalne par charge lagta hai.**

```text
Input   Output
2 3 5   9
1 1 1
9 2 1
```

Right, right, down wala raasta 4 ke squares leta hai aur ek baar mudta hai, to 9 lagta hai. Baaki zyada mudte hain ya 9 wala square lete hain.

## Samasya samjho

- Raasta sirf right ya down chalta hai, ek square ek baar.
- `crowd` har square par dena hai, pehle aur aakhri par bhi.
- `turn` har disha badalne par dena hai.

> **Note:** Bilkul pehle step se pehle koi disha nahi thi, to wo kabhi mod nahi hota.

## Hal tak pahuncho

### Example 1: sasti arrival jo baad me mehngi nikli

Kisi square par right se sasta pahunch sakte ho, ya down se thoda mehnga. Agar agla step down hi hai, to mehnga wala mod ka paisa nahi deta aur jeet sakta hai. Isliye har square par ek number kaafi nahi.

**Kyun ye example?** Isse dikhta hai ki disha bhi situation ka hissa hai, sirf square nahi.

### Brute force

Har raasta try karo aur costs aur mod jodo. 300 rows aur columns me itne raaste hain ki try nahi ho sakte.

### Optimal

Har square ke liye do values rakho: down step se sabse sasti arrival aur right step se. Down arrival upar wale square se aati hai: ya wahan bhi down chale the, ya right chale the aur ab `turn` do. Right arrival baayein square se waise hi. Square ki bheed cost jodo. Aakhir me chhoti value lo. Har row ko sirf pichhli row chahiye, to `m` length ke do arrays kaafi hain.

## Code likho

Input padho, `cheapestCarry` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:porter-sacks-turning-charge-run]]

Time complexity O(n · m) hai aur extra space O(m) hai.

Aam galti: har square par ek best cost aur uski disha rakhna, jisse wo arrival phenk dete ho jo baad me mod bacha leti.

**Jab agle step ka daam pichhli chaal par depend kare, to chaal ko state me daalo.**
