## Samasya

**Do bag bharo, har ek me wazan `t` wala padosi parcels ka block, aur parcels kam se kam lago.**

```text
Input       Output
5 5         3
2 3 4 1 5
```

`t = 5` par achhe blocks 2 3, 4 1 aur 5 hain. Block 5 me ek parcel hai aur uske saath do wala ek block aa sakta hai, to jawab 3 hai.

## Samasya samjho

- Ek bag sirf padosi parcels leta hai.
- Dono blocks chipke ho sakte hain, par koi parcel common nahi ho sakta.
- Jawab parcels ki ginti hai, ya -1.

> **Note:** Saare wazan positive hain, isliye lamba block hamesha bhaari hota hai. Isi wajah se sirf aage badhne wali window har achha block dhoond leti hai.

## Hal tak pahuncho

### Example 1: sabse chhota block jaal hai

`t = 10` aur wazan 1, 1, 8, 2, 7, 1 lo. Achhe blocks 1 1 8, 8 2 aur 2 7 1 hain. Block 8 2 sabse chhota hai, par baaki dono se uska ek parcel common hai. Jawab do lambe blocks se banta hai: 6 parcels.

**Kyun ye example?** Yahan sabse chhota block pehle chunne se -1 aata hai, jo galat hai.

### Brute force

Saare achhe blocks dhoondo, phir bina common parcel wala har joda aazmao. Wazan `t` wale 100000 parcels par karib 5 billion jode hote hain.

### Optimal

Window ka right end badhao. Jab tak window zyada bhaari ho, left end badhao. Jab sum `t` ho, to `left` se `right` tak ek achha block mila. Left side par uska best saathi `left` se pehle khatam hone wala sabse chhota achha block hai, jo `best[left - 1]` me rakha hai. Phir sabse chhoti length update karke `best[right]` me rakho.

## Code likho

Input padho, `twoBags` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-two-exact-weight-mail-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: do sabse chhote blocks ko bina alag hone ki jaanch ke jod dena.

**Do alag blocks ke liye, right wale ko fix karo aur har jagah ke liye best left wala yaad rakho.**
