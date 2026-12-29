Ek truck ke numbered messages kram se dikhao. Number missing ho to ruko, phir use dobara maango, phir uske bina aage badho.

Ek phool exporter ki screen har truck ki kahani dikhati hai, jaise "door open" aur "door shut". Truck ka box apne messages par 1, 2, 3, … number lagata hai. Screen poori dopahar ruki rahi kyunki message 412 aaya hi nahi.

**Class `InOrder` likho**, ek truck ke liye. `InOrder(box, wait, give_up)` ki shuruaat mein kuch nahi dikhaya gaya; pehla number 1 hai. **Dono methods un numbers ki list return karte hain jo ab dikhaye ja sakte hain**, kram se, ya `[]`.

`take(at, n)`: message `n` second `at` par aaya.

- `n` dikhaya ja chuka hai, rakha hua hai ya chhoda ja chuka hai, to ignore karo.
- Warna use rakh lo; ab wo missing nahi. Har chhota number jo nahi aaya aur jiske na aane ka pehle pata nahi tha, **`at` se missing** hai.
- Phir agla number dikhao, aur uske baad wala, jab tak wo rakhe hue hain.

`tick(at)`: ghadi, beech beech mein call hoti hai. Isi kram mein:

1. Har missing number jise `give_up` ya usse zyada second pehle **maanga** gaya tha, chhod do. Ab uska intezaar nahi.
2. Wo saare numbers lo jo `wait` ya usse zyada second se missing hain aur **abhi tak maange nahi gaye**. Koi ho to `box.ask(numbers)` **ek baar** call karo, sab ke saath, chhote se bade. Har number sirf ek baar maanga jaata hai.
3. Jo ab dikhaya ja sakta hai dikhao, chhode hue numbers ko paar karke.
