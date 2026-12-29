## Samasya

**Aisa order banao jiski copy aur jiske jawab uske saath kuch share nahi karte.**

```text
Input               Output
7                   rice:40:2 dal:90:1
add mon rice 40 2   rice:40:2 dal:90:1 tea:25:2
add mon dal 90 1    220
copy mon tue
add tue tea 25 2
show mon
show tue
total tue
```

`tue`, `mon` ki tarah rice aur dal se shuru hota hai. Tea sirf `tue` mein jaati hai, isliye `mon` mein ab bhi do lines hain aur `tue` 220 ka hai.

## Samasya samjho

- `Line` ke fields khule hain: jiske paas wo hai, wo use badal sakta hai. Isliye order apni lines kabhi bahar na de.
- Jo item phir aaye wo doosri line nahi banata, aur uska price wahi rehta hai.
- "Dono taraf se" ka matlab hai ki copy ke baad purana order bhi badal sakta hai.

> **Note:** Sirf list copy karna shallow copy hai; hisse bhi copy karna deep copy hai.

## Hal tak pahuncho

### Example 1: hafte ka chai ka order

`mon` mein tea 5 ki hai, quantity 2. Hum use `wed` mein copy karte hain aur `wed` mein 9 set karte hain. `mon` ab bhi 10 ka hai aur `wed` 45 ka. Helper `wed` ki lines par 0 likhta hai, aur wo ab bhi 45 ka hai.

**Kyun ye example?** Ek badlav copy se aata hai, doosra `lines()` se; dono order par ruk jaane chahiye.

### Brute force

List copy karo aur wahi list bahar de do. Jab tak sirf lines jodte ho, sahi dikhta hai. Pehla `setQuantity` ya line par likhne wala pehla caller dikha deta hai ki objects share hain.

### Optimal

Order apne `Line` objects ka maalik hai. `lines()` nayi list banata hai jisme har ek ke liye nayi `Line` hai, aur `copy()` naye order ke liye wahi kadam use karta hai. Isliye line kaise copy hoti hai ye ek hi jagah pata hai. C++ mein lines seedhi values ho sakti hain, aur vector copy karne se wo bhi copy hoti hain.

```text
   Order <*>-------------------> Line
   addItem, setQuantity   0..*   item
   total                         price
   lines   -> new Lines          quantity
   copy    -> new Order with new Lines

   order "mon" --> [rice 40 2] [dal 90 1]
   its copy    --> [rice 40 2] [dal 90 1]    (other objects)
```

## Code likho

Ek `Order` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a copy hai aur extra space O(n) hai.

Aam galti: Ye sochna ki nayi list matlab nayi lines. `list(...)`, `new ArrayList<>(...)` aur `[...lines]` sirf references copy karte hain.

**Jab poora copy karo, to uske apne hisse bhi copy karo.**
