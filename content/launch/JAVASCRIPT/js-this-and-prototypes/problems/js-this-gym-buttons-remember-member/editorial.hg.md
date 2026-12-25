## Samasya

**Kaunsa function aisa button deta hai jo screen ke baad mein dabane par bhi apna member yaad rakhe?**

```text
Input        Output
1 3          button 1
asha         asha 20 1
1 1 20       asha 40 2
2 1 bare
2 1 screen
```

Asha 20 kilo ka button banati hai. Pehli press se uska total 20 aur 1 set hota hai, doosri se, jo screen ke through hai, 40 aur 2 sets.

## Samasya samjho

- Press ko koi argument nahi milta, isliye button ko weight aur member dono yaad rakhne hain.
- Screen `this` ko ya to khud par set karti hai ya kuch nahi par; dono member nahi hain.

> **Note:** line press ke waqt banni chahiye, kyunki total aur name badalte hain.

## Hal tak pahuncho

### Example 1: button jo banane wale se door dabta hai

Maano dev `makeButton(15)` call karta hai. Is call ke andar `this` dev hai. Wahin ek arrow function banta hai aur return hota hai. Baad mein dev ka name deva ho jaata hai aur screen `screen.press()` chalati hai. Arrow screen ko ignore karta hai: wo ab bhi dev ka object use karta hai, us par `lift(15)` call karta hai aur naya name padhta hai, to milta hai `deva 15 1`.

**Kyun ye example?** press ke waqt dot se pehle screen thi, phir bhi weight member ko hi mila.

### Brute force

Ek list rakho jo har button ko uske member se jode, aur screen us member par `lift` call kare. Iske liye screen ka program badalna padega, jo tum nahi kar sakte; `makeButton` sirf ek function wapas de sakta hai.

### Optimal

`this` is baat se set hota hai ki function kaise call hua, isliye return kiya hua normal function member kho deta hai. Arrow function ka apna `this` nahi hota, wo bahar wali call wala object padhta hai, yahan member. Wo `kg` bhi yaad rakhta hai. `() => this.lift(kg)` return karo: har press par member ka abhi wala name aur total padha jaata hai.

## Code likho

Input padho, `makeButton` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n + q) hai aur extra space O(n + q) hai.

Aam galti: `this.lift` ya normal function return karna; press ke waqt `this` member nahi rehta aur program crash ho jaata hai.

**Callback apna object tab tak yaad nahi rakhta jab tak tum yaad na karwao.**
