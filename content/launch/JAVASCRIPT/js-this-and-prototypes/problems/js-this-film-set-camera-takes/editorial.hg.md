## Samasya

**Kaunse do functions se har camera apne takes aur film khud rakhta hai?**

```text
Input     Output
2 4       1
wide 10   -1
close 5   wide 1 6
1 1 4     close 0 5
1 2 6
2 1
2 2
```

Wide camera 4 seconds ko take 1 maanta hai aur uske paas 6 bachte hain. Close camera 6 seconds mana karta hai kyunki uske paas sirf 5 hain, isliye wo 0 takes report karta hai.

## Samasya samjho

- Wahi `shoot` aur `report` saare cameras par lage hain, isliye unka code kisi ek camera ka naam nahi le sakta.
- `{ ...camera }` se bani copy ko apne numbers milte hain par functions bilkul wahi rehte hain.

> **Note:** `this` function call hote waqt tay hota hai, likhne ki jagah se nahi.

## Hal tak pahuncho

### Example 1: camera aur uski copy

Camera `top` lo jiske paas 20 seconds hain. `top.shoot(8)` mein `this` `top` hai: 8 zyada se zyada 20 hai, to `left` 12 ho jaata hai aur `takes` 1. Ab iski copy `spare` banao. `spare.shoot(12)` mein `this` `spare` hai: uska `left` 0 aur `takes` 2 ho jaata hai. `top` ke paas abhi bhi 12 seconds aur 1 take hai.

**Kyun ye example?** ek hi function ne do alag objects badle, har baar wo jo dot se pehle tha.

### Brute force

Takes aur film cameras ke bahar ek table mein rakho aur har call par camera dhundho. Par function ko camera number milta hi nahi, sirf seconds milte hain. `this` ke bina use pata nahi ki kaunsi row badlni hai, aur ek shared counter saare cameras ko mila deta hai.

### Optimal

`object.method()` jaisi call mein JavaScript `this` ko `object` set karta hai. Isliye `shoot` `this.left` check karta hai, use ghatata hai, `this.takes` badhata hai aur return karta hai. Mana hua take kuch badalne se pehle `-1` return karta hai. `report` `this` ki teeno properties jodta hai. Har call constant time leti hai.

## Code likho

Input padho, `shoot` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n) hai.

Aam galti: ginti ko function ke bahar variable mein rakhna; phir saare cameras ek hi ginti share karte hain.

**Method call mein `this` wahi hai jo dot se pehle khada hai.**
