## Samasya

**`HashSet` ko kaise samjhayein ki same title aur edition wale do `Book` objects ek hi kitaab hain?**

```text
Input     Output
4         new
Gita 1    new
Gita 2    old
Gita 1    new
Atlas 1   3
```

`Gita 1` new hai, `Gita 2` bhi new hai kyunki edition alag hai, doosri `Gita 1` old hai, aur `Atlas 1` new hai. Teen alag kitaabein bachti hain.

## Samasya samjho

- Har parchi naya object banati hai, isliye "wahi object" kabhi nahi hota.
- Barabari dono fields se tay hoti hai, aur capital letters ka farak padta hai.

> **Note:** `equals` ka parameter `Object` hai, `Book` nahi; `Book` likhne se sirf ek aur method banta hai jise set kabhi call nahi karta.

## Hal tak pahuncho

### Example 1: ek shelf par do edition

`Kosh 2` add karo: set khaali hai, to `new` print hota hai. `Kosh 3` add karo: title barabar hai par edition nahi, to `equals` false deta hai aur `new` print hota hai. `Kosh 2` phir add karo: set hash code nikalta hai, wahan pehli kitaab milti hai, `equals` true deta hai, aur `old` print hota hai. Size do hai.

**Kyun ye example?** isse dikhta hai ki hash code sahi jagah tak le jaata hai aur aakhri faisla `equals` karta hai.

### Brute force

Ek list rakho aur har nayi parchi ko har purani parchi se compare karo. Ye sahi hai, par 20000 alag parchiyon par lagbhag 200 million comparisons lagte hain.

### Optimal

`HashSet` pehle `hashCode` call karke ek chhota dabba chunta hai, phir sirf usi dabbe ke andar `equals` call karta hai. Isliye barabar objects ka hash code same hona zaroori hai. `equals` mein jo `Book` nahi hai uske liye false do (`null` par bhi `instanceof` false hota hai), phir edition `==` se aur title `equals` se compare karo. `hashCode` mein `Objects.hash(title, edition)` return karo. Dono methods wahi do fields use karte hain, aur `@Override` se compiler galat signature pakad leta hai.

## Code likho

Ek `Book` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: sirf `equals` likhna. Tab do barabar kitaabon ke hash code alag ho sakte hain, wo alag dabbon mein jaati hain, aur set mein dono reh jaati hain.

**`equals` aur `hashCode` hamesha saath override karo, same fields par.**
