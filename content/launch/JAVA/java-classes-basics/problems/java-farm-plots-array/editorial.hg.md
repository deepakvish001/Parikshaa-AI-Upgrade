## Samasya

**Jab kuch jagah khaali hon to fasalon ki line array mein kaise rakhein?**

```text
Input     Output
3 4       2
1 1 2 5   0
2 1 9     1
4         -1 5
3 2 3     -1 -1 5
```

Pehla sow do fasal banata hai. Plot 1 ko 9 paani dene par 0 bachta hai, negative nahi, isliye harvest use le leta hai. Swap plot 2 ki fasal plot 3 mein le jaata hai.

## Samasya samjho

- Objects ke naye array mein sirf `null` hota hai.
- Jis plot mein fasal hai wo harvest tak dobara nahi boya jaata.
- Khaali plot ke liye `-1` print hota hai.

> **Note:** har plot ko apna alag `Crop` object chahiye.

## Hal tak pahuncho

### Example 1: ek object ya teen

Teen plots 6 din wali fasal se boo. `new` loop ke andar ho to teen fasalein hain, aur beech wali ko 2 paani dene par 6, 4, 6 milta hai. Agar loop se pehle ek fasal banakar teen jagah rakho, to wahi paani 4, 4, 4 dikhata hai, kyunki teeno jagah ek hi object ka naam hain.

**Kyun ye example?** farak tabhi dikhta hai jab unme se ek badla jaaye.

### Brute force

Numbers ka array rakho jisme khaali -1 ho. Output sahi aata hai, par har jagah -1 ka matlab check karna padta hai, aur number ko zero se neeche jaane se koi nahi rokta.

### Optimal

`n + 1` size ka `Crop[] plots` banao. `sow` `l..r` par chalta hai aur har `null` ke liye nayi fasal banata hai. `water` `null` check karta hai, phir fasal `Math.max` se apne din khud kam karti hai. `swap` do references badalta hai, jo `null` par bhi chalta hai. `harvest` taiyaar jagah ko `null` karta hai.

## Code likho

Ek `Farm` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q * n) hai aur extra space O(n) hai.

Aam galti: loop se pehle ek hi baar fasal banana aur wahi reference har plot mein rakhna.

**Objects ka array references ka array hai; har object tumhe khud banana hota hai.**
