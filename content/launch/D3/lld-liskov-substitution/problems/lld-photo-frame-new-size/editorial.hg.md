## Samasya

**Har frame ek side ki maang poori kare aur doosri side ko na chhue.**

```text
Input              Output
5                  30 20 320
photo team 30 20   40 20 380
show team          470
wide big team 40
show big
fit big 25 50
```

30 aur 20 ka border 100 hai, isliye daam 320 hai. 40 chauda karne par height 20 rehti hai aur daam 380 hai. Fit hua frame 450 + 20 ka hai.

## Samasya samjho

- `withWidth` dono sides ka vaada karta hai: ek nayi hai, ek wahi rehti hai.
- Vaada `Frame` ka hai, usi class ke frame ka nahi.
- `price` class ka hai, isliye jo frame square nahi raha uska daam bhi waise hi lagna chahiye.

> **Note:** Shabdon mein "is a" kaafi nahi. Child class ko wahi karna hai jis par parent ke callers bharosa karte hain.

## Hal tak pahuncho

### Example 1: ek school ka order

7 ka square 84 ka hai. Height 9 maango to 7 aur 9 ka frame 116 mein banta hai. Height 7 hi maango to wahi square 84 mein hai.

**Kyun ye example?** Dono maang mein 2 cm ka farak hai aur do alag classes nikalti hain.

### Brute force

Child ko waisa hi chhodo aur `fit` ke andar square check karo. Frame ka size badalne wala agla code ye chaal nahi jaanta, aur 10 aur 15 ki photo ke liye customer ko 15 aur 15 ka frame milta hai.

### Optimal

`SquareFrame` ko `PhotoFrame` ke bagal mein rakho. Apni hi side maangi jaaye to wo wahi rehta hai. Kisi aur size par wo `PhotoFrame` deta hai, jo apna border aur daam khud jaanta hai. Koi frame badalta nahi, isliye purane naam ka size galti se naya nahi ho sakta.

```text
              «interface» Frame
              width, height, price
              withWidth, withHeight
               ^                ^
               |                |
          PhotoFrame <------ SquareFrame
          width, height      side
               makes one for a new size
```

## Code likho

Ek `SquareFrame` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a command hai aur extra space O(f) hai.

Aam galti: Square ke `withWidth` mein exception phenkna. Isse galat jawab ki jagah inkaar aa jaata hai: caller ko har size ke liye frame ka vaada mila tha.

**Child tab sahi hai jab parent ke liye likhe code ko uske baare mein ek shabd bhi na kehna pade.**
