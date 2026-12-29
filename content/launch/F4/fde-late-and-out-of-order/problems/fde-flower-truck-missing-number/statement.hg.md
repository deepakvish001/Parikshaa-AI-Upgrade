Ek phool exporter ki screen har truck ki kahani dikhati hai: darwaza khula, darwaza band, engine off, engine on. Kahani **kram se** honi chahiye. Truck ka box apne messages par 1, 2, 3, … number lagata hai. Ek din screen par "door shut" pehle aaya aur "door open" baad mein, aur agle din wo poori dopahar ruki rahi kyunki message 412 aaya hi nahi. Jo message nahi dikh raha wo zyadatar sirf late hota hai, isliye pehle ruko. Phir box se maango, wo message dobara bhej sakta hai. Aur usse bhi kaam na bane to uske bina aage badho.

**Class `InOrder` likho**, ek truck ke liye. `InOrder(box, wait, give_up)` ki shuruaat mein kuch nahi dikhaya gaya; pehla number 1 hai. Dono methods un numbers ki list return karte hain jo **ab dikhaye ja sakte hain**, kram se, aur koi na ho to `[]`.

`take(at, n)`: message `n` second `at` par aaya.

- Agar `n` pehle dikhaya ja chuka hai, pehle se rakha hai, ya chhoda ja chuka hai, to use ignore karo.
- Warna use rakh lo; wo missing tha to ab nahi hai. Har chhota number jo nahi aaya aur jiske na aane ka pehle pata nahi tha, wo **`at` se missing** hai.
- Phir agla number dikhao, aur uske baad wala, jab tak wo rakhe hue hain.

`tick(at)`: ghadi, beech beech mein call hoti hai. Isi kram mein:

1. Har missing number jise `give_up` ya usse zyada second pehle **maanga** gaya tha, chhod diya jaata hai: ab uska intezaar nahi.
2. Wo saare numbers lo jo `wait` ya usse zyada second se missing hain aur **abhi tak maange nahi gaye**. Koi ho to `box.ask(numbers)` **ek baar** call karo, sab ke saath, chhote se bade. Har number sirf ek baar maanga jaata hai.
3. Jo ab dikhaya ja sakta hai dikhao, chhode hue numbers ko paar karke.
