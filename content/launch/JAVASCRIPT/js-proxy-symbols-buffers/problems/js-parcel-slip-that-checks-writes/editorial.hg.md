## Samasya

**Object ka aisa view kaise banayein jo galat write aur delete mana kare aur read waisi hi rahe?**

```text
Input               Output
2 6                 ok
weight 1 5000 200   RangeError
stamps 0 10 2       ReferenceError
set weight 750      750
set stamps 11       TypeError
set color 3         2
get weight          weight=750 stamps=2
drop stamps
get stamps
```

750, 1 aur 5000 ke beech hai, isliye slip mein store hota hai. 11 `stamps` ke liye bada hai, `color` kisi rule mein nahi hai, aur delete mana hai, isliye `stamps` abhi bhi 2 hai.

## Samasya samjho

- View aur slip ka data ek hi hai, do copies nahi.
- Teen checks ka order tay karta hai ki kaunsa error print hoga.

> **Note:** read ke liye koi code nahi chahiye, kyunki jo trap nahi hota use proxy aage bhej deta hai.

## Hal tak pahuncho

### Example 1: aisa naam jo rules ko sirf inherit hua hai

Ek field `fee` lo, 0 se 9. `view.constructor = 3` likho. Trap ko naam `constructor` milta hai. `"constructor" in rules` true hai, kyunki har object use inherit karta hai, to `in` wala check aage nikal jaata. `Object.hasOwn(rules, "constructor")` false hai, isliye `ReferenceError` throw karte hain.

**Kyun ye example?** seedha sa dikhne wala naam `in` se likhe check ko paar kar sakta hai.

### Brute force

Rules ke har field ke liye getter aur setter wala naya object banao. Known fields check ho jaate hain, par `view.color = 3` aapka koi code chalaye bina wrapper par nayi property bana deta hai, aur delete setter hata deta hai.

### Optimal

`Proxy` caller aur slip ke beech baithta hai. Uska `set` trap har naam ke liye chalta hai, known ho ya nahi. Pehle check karo ki naam `rules` ki own key hai, phir `Number.isInteger`, phir dono limits. Sahi write `Reflect.set` se aage jaata hai aur uska result trap return karta hai. `deleteProperty` trap bas throw karta hai. `get` trap nahi hai, isliye read slip ko jaisa hai waisa dikhati hai.

## Code likho

Input padho, `guardSlip` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: slip ki copy ko wrap karna; phir back office ke direct writes view mein kabhi nahi dikhte.

**Proxy darwaze par pehra deta hai, aur peeche wala object hi ek matra copy rehta hai.**
