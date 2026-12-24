## Samasya

**Left gali se pahunche aakhri gharon ke cans jodo.**

```text
Input           Output
7               10
1 2 3 4 5 6 7
```

Aakhri ghar 4, 5, 6 aur 7 hain. 4 aur 6 left children hain, to total 10.

## Samasya samjho

- Har number ek ghar ko chahiye cans hain, aur `-1` yaani gali nahi.
- Ghar aakhri bhi ho aur parent ke left me bhi.
- Mandir wala ghar kabhi nahi ginta.

> **Note:** Pehle kahin left gali li ho, ye kaafi nahi, sirf aakhri gali maayne rakhti hai.

## Hal tak pahuncho

### Example 1: right ke baad left mod

`5 -1 9 3` lo. 5 se right gali 9 tak, aur 9 se left gali 3 tak. 3 left wala aakhri ghar hai, to total 3.

**Kyun ye example?** Gina jaane wala ghar right side ke andar gehrai me hai, to poora tree dhoondhna padta hai.

### Brute force

Har left child ko dekho aur check karo ki uske apne children nahi. Arrays se ye bhi O(n) hai.

### Optimal

Ghar ko apni side nahi pata, par parent ko pata hai. To ek flag saath bhejo: left jaate waqt true, right jaate waqt false, aur mandir wale ghar ke liye false. Aakhri ghar par cans tabhi jodo jab flag true ho. Warna dono children par jao.

## Code likho

Input padho, `leftEndTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:left-lane-end-houses-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har left ghar jod dena, chahe usse aage galiyan jaati hon.

**Jo node khud nahi dekh sakta, wo parent neeche bhej sakta hai.**
