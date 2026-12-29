## Samasya

**Document par chalna ek hi jagah likho, aur kitne bhi visitors ko sunne do.**

```text
Input         Output
10            1:trip 1.1:food 1.2:bus
doc trip      trip=42 food=12 bus=0
para 30       <trip p30 <food p12 >food <bus @map >bus >trip
open food
para 12
close
open bus
picture map
outline 2
count
trace none
```

Outline `trip` ke andar `food` aur `bus` ko number deta hai. Count `food` ke 12 words `trip` ke 30 mein jodta hai. Trace khud wo walk hai.

## Samasya samjho

- `Section` har hisse ko ek jaisa maanta hai: `accept` call karta hai aur kabhi nahi poochta ki hissa kya hai.
- `enterSection` ka jawab hisson ke baare mein tay karta hai, `leaveSection` ke baare mein nahi.
- Enter aur leave jodi mein aate hain, brackets ki tarah, isliye stack hamesha fit hota hai.

> **Note:** Kya karna hai ye visitor chunta hai; kram tree sambhalta hai.

## Hal tak pahuncho

### Example 1: depth 2 ka outline

Counters [0] se shuru hote hain. `fest` mein enter par [1], phir [1, 0]. `food` mein enter par [1, 1], line 1.1, phir [1, 1, 0]; jawab na hai. `food` se leave par [1, 1]. `bus` mein enter par [1, 2], line 1.2.

**Kyun ye example?** Isse dikhta hai ki na ke baad bhi leave aana chahiye, warna agli line 1.1.1 hoti.

### Brute force

Har sawaal ke liye `Section` mein recursive method daalo. Har ek wahi loop dohrata hai, aur har naya sawaal us class ko badalta hai jise har document istemal karta hai.

### Optimal

Walk ek baar `accept` mein likho, hisson se pehle aur baad mein ek call ke saath. `Outline` har khule level ka aakhri number rakhta hai. `WordCount` khule sections ki jagah rakhta hai aur leave par jod bahar wale ko deta hai. Program ka `Trace` usi walk par chalta hai, tree mein bina badlaav ke.

```text
   Node  accept(visitor) ------------> DocVisitor
    ^        ^        ^                enterSection, leaveSection,
    |        |        |                visitParagraph, visitPicture
 Section  Paragraph  Picture             ^          ^         ^
    |                                    |          |         |
    +---0..*---> Node                 Outline   WordCount   Trace
   (its parts, in order)              lines     counts   (the program's)
```

## Code likho

Ek `Section` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) for a question hai aur extra space O(n) hai.

Aam galti: `leaveSection` sirf haan ke baad call karna. Jo visitors hamesha haan kehte hain wo chalte hain, isliye galti chhupi rehti hai, jab tak koi na nahi kehta aur uska stack ek level zyada gehra nahi ho jaata.

**Visitor har enter sunta hai to use har leave bhi sunna chahiye.**
