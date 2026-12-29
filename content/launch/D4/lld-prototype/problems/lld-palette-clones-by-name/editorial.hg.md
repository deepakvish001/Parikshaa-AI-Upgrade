## Samasya

**Taiyaar widgets ko naam se rakho aur kisi bhi kism ki alag copies do.**

```text
Input             Output
7                 slider:0-10:20
button send 40    button:send:40
slider 0 10 5     mail volume
save 1 mail 1
save 1 volume 2
create 1 volume
create 1 mail
names 1
```

Dono widgets jaise hain waise save hote hain, 5 to pehle hi 20 ban chuka tha, aur har `create` save kiye hue ki copy deta hai.

## Samasya samjho

- Palette haalat rakhti hai, classes nahi: alag width wale do buttons do entries hain.
- `clone()` interface mein hai, isliye palette us class ki bhi copy kar sakti hai jiska naam usne nahi suna.
- 20 wala niyam `Slider` ka hai, ek hi method mein, jise constructor bhi istemal karta hai.

> **Note:** Naam se prototype tak ke map ko aksar prototype registry kehte hain.

## Hal tak pahuncho

### Example 1: clinic ki shaam wali screen

Width 30 ka button `next`, `n` naam se save hota hai, phir caller apna button 70 ka kar deta hai. `create` width 30 deta hai. Is copy ko 45 karte hain, aur agla `create` phir 30 hi deta hai.

**Kyun ye example?** Isme dono darwaaze jaanche jaate hain: `save` ke baad caller ka object, aur `create` ke baad user ka object.

### Brute force

Kism aur uske numbers rakho aur har kism ke `if` se phir banao. Har naye widget par `Palette` kholni padti hai, aur chhupi haalat, jaise stamp ki ginti, aasani se chhoot jaati hai.

### Optimal

Har widget khud apni copy banaye aur palette naam se widget tak ka map rakhe. `save` mein `widget.clone()` rakha jaata hai, `create` rakhe hue ka clone deta hai. Isliye rakha hua object kisi aur ke paas nahi aur badal nahi sakta. Nayi kism ke liye `Palette` nahi badalti, aur nayi entry ke liye nayi class bhi nahi chahiye, yahi factory se fark hai.

```text
   Palette ------------------> «interface» Widget
   save, create         0..*   clone(), resize(width), show()
   remove, names                 ^        ^        ^
                                 |        |        |
                              Button   Slider    Stamp
                                                 (the program's)

   caller's widget --clone--> palette --clone--> user's widget
```

## Code likho

Ek `Palette` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for save and create, O(m log m) for names hai aur extra space O(m) for m names hai.

Aam galti: Sirf `create` mein clone karna. Sab theek lagta hai jab tak koi save kiye hue widget ko nahi badalta, aur tab palette ki entry bhi badal jaati hai.

**Andar lete waqt aur bahar dete waqt clone karo, to prototype sirf tumhara rehta hai.**
