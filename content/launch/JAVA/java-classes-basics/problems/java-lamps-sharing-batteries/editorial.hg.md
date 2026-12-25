## Samasya

**Jab lamps ek battery share karte hain to lamps aur batteries saath kaise kaam karte hain?**

```text
Input     Output
1 2 3     yes 12
20        no 12
1 2       20
1 3
1 1 4
1 2 5
3 1 100
```

Dono lamps 20 units wali ek battery par hain. Pehla 8 leta hai. Doosra 15 maangta hai, 12 paata hai aur kuch nahi leta. Charge se 112 banta, isliye capacity 20 par ruk jaata hai.

## Samasya samjho

- Kitne units hain ye sirf battery jaanti hai.
- Lamp ek battery ka reference rakhta hai aur use badal sakta hai.
- Shot ya poora hota hai ya bilkul nahi.

> **Note:** `draw × minutes` 10 billion tak jaata hai, jo `int` se bahut aage hai.

## Hal tak pahuncho

### Example 1: ek battery, do lamps

9 units ki battery aur draw 2 wale do lamps lo. Dono lamp objects usi ek battery ka reference rakhte hain. Lamp A 3 minute shoot karta hai aur battery 3 par aa jaati hai. Phir lamp B 2 minute maangta hai, yaani 4 units, aur mana ho jaata hai. Use lamp A ke baare mein kuch batana nahi pada.

**Kyun ye example?** doosre lamp ko pehle ka istemaal sirf isliye dikhta hai kyunki battery object ek hai.

### Brute force

Units ka array aur har lamp ki battery number ka array rakho, aur saara kaam `main` mein karo. Sahi hai, par battery ke rules poore program mein bikhar jaate hain.

### Optimal

`Battery` `capacity` aur `units` ko private rakhti hai aur `take` aur `charge` deti hai, jo units ko 0 aur capacity ke beech rakhte hain. `Lamp` `Battery` ka reference aur apna draw rakhta hai; `shoot` `long` mein multiply karke amount `take` ko deta hai. Lamp hilana ek assignment hai.

## Code likho

Ek `Lamp` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m + n + q) hai aur extra space O(m + n) hai.

Aam galti: lamp ko units ka apna field dena, jo lagate waqt copy hota hai; baaki lamps ko uska istemaal kabhi nahi dikhta.

**Object share karo, uske number ki copy nahi.**
