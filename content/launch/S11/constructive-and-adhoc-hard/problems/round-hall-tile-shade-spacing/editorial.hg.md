## Samasya

**Shades ko ring par aise lagao ki paas ki jagahon ko door ke shades milein, ya batao ki ye mumkin nahi.**

```text
Input   Output
2       2 4 1 3 5
5 2 2   -1
4 2 2
```

5 jagahon ka ring 2 4 1 3 5 hai aur wapas 2: har padosi me 2 ya 3 ka fark hai. 4 jagahon ke liye koi kram kaam nahi karta.

## Samasya samjho

- Sirf wo jodiyan matter karti hain jinki ring distance 1 se `a − 1` hai.
- `a = 1` ya `b = 1` (ya ek hi jagah) ho to har kram sahi hai.
- Product `10^10` tak ja sakta hai.

> **Note:** Seedhi row me n = a·b chal jata hai. Ring ka jod usi ek size ko namumkin bana deta hai.

## Hal tak pahuncho

### Example 1: terah jagah

n = 13, a = 3, b = 4 lo. 13 > 12 hai, to remainder 3, 2, 1, 0 likhte hain: shades 4 8 12, phir 3 7 11, phir 2 6 10, phir 1 5 9 13. Class ke andar padosiyon me 4 ka fark hai. Jod par, jaise 12 aur 3, ya 13 aur 4, fark 9 hai. Do door wali jagah, jaise 8 aur 3, me 5 ka fark hai.

**Kyun ye example?** 13 a·b se ek zyada hai, yani sabse tang ring jo banta hai, isliye har jod limit ke paas hai.

### Brute force

Har jagah par har shade try karo aur niyam tootne par peeche lauto. Ye factorial hai aur lagbhag das jagah par ruk jata hai.

### Optimal

Maano a, b ≥ 2 aur n > 1. Shades 1..b ka aapas me fark b se kam hai, to unki jagahein ek doosre se kam se kam `a` door hain: iske liye n ≥ a·b chahiye. Agar n = a·b ho, to wo jagahein theek har a-vi jagah hain. Shades 2..b+1 ke liye bhi yahi baat hai. Dono sets me b − 1 jagah common hain, to dono set ek hi hain, aur shade b+1 wahin baithta jahan shade 1 hai. Isliye n ko a·b se bada hona padega. Tab remainder b−1, b−2, ..., 0 ki classes likho, har ek b ke step se. Har class me kam se kam a shades hain aur aakhri likhi class me kam se kam a+1. a se paas ki do jagah ya to ek class me hain (fark kam se kam b) ya do padosi blocks me, jahan fark b ka multiple plus ek hai, kam se kam b+1.

## Code likho

Input padho, `shadeRing` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:round-hall-tile-shade-spacing-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: seedhi row ka niyam `n ≥ a·b` laga dena, ya classes ko 0 se upar ki taraf likhna.

**b sabse chhoti values se bound nikaalo, phir class dar class bharo.**
