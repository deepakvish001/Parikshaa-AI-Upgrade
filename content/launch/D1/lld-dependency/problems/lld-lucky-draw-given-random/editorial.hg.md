## Samasya

**Coupons ke box se winners nikalo, jahan har random number diye gaye source se aaye.**

```text
Input            Output
8                1
fixed 2 5 0      1
enter asha 1     1
enter bina 1     chetan
enter chetan 1   bina
draw             chetan bina
draw             3 2
winners
asked
```

Box mein 3 coupons hain aur source 2 kehta hai, isliye chetan jeetta hai. Bache 2 mein 5 mod 2 = 1 bina ka coupon hai. Source se pehle 3 aur phir 2 poocha gaya.

## Samasya samjho

- Do kaam alag rakhe hain: source number banata hai, draw use person mein badalta hai.
- `SeededSource` random dikhta hai, par uski row seed se tay hai. Ek hi seed ke do draw ek jaise hone chahiye.
- Source se kitni baar poocha, ye bhi contract ka hissa hai, kyunki har sawaal row ko aage badhata hai.

> **Note:** Ye phir se dependency injection hai. Chance bhi bas ek aur cheez hai jo class ko chahiye.

## Hal tak pahuncho

### Example 1: ek housing society jo mixer aur kettle ka draw karti hai

Meena ke 2 coupons hain aur Omar ke 3. Source se 5 poocha jaata hai aur wo 3 kehta hai. Coupon 0 aur 1 Meena ke hain, isliye 3 Omar ka doosra coupon hai. Uske saare coupons nikal jaate hain. Phir source se 2 poocha jaata hai, aur wo kuch bhi kahe, Meena jeetti hai.

**Kyun ye example?** Isse dikhta hai ki number person kaise banta hai, aur limit winner ke saare coupons se ghatti hai.

### Brute force

`draw` ke andar language ka random function call karo. Draw theek hai, par koi shikayat kare to tum use dobara nahi chala sakte, aur test bas itna dekh sakta hai ki koi naam aaya.

### Optimal

Constructor se mila source rakho. `draw` mein pehle dekho ki box khaali to nahi. Phir coupons ki ginti ke saath ek baar poocho, aur persons par kram se chalo jab tak number kisi ke coupons ke andar na aa jaaye. Winners doosri list mein jaate hain, aur bahar sirf copy di jaati hai.

```text
   LuckyDraw ------------------> «interface»
   box: name, coupons            RandomSource
   winners                       next(limit)
   enter, draw, winners            ^      ^
                                   |      |
                          SeededSource   NotedSource, FixedSource
                          number         (the program's)
```

## Code likho

Ek `LuckyDraw` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a draw hai aur extra space O(n) hai.

Aam galti: Result pasand na aaye to source se dobara poochna. Naam sahi lag sakte hain, par aage ka har draw khisak jaata hai.

**Chance ko bahar se aane do, aur wahi shuruaat wahi kahani degi.**
