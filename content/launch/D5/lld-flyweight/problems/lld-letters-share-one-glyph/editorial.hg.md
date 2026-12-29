## Samasya

**Page ke saare ek jaise letters ko ek hi glyph object istemal karne do.**

```text
Input          Output
7              d/serif@1 a/serif@2 d/serif@3
type d serif   yes
type a serif   no
type d serif   d:serif a:serif
draw
same 1 3
same 1 2
cast
```

Letter d do baar type hua aur ek baar cast hua. Jagah 1 aur 3 par wahi object hai, aur use 1 aur 3 par draw karne se do text milte hain.

## Samasya samjho

- Letter aur font kabhi nahi badalte, isliye wo glyph ke andar rehte hain.
- Jagah glyph ke ek istemal ki hai, isliye wo `draw` ke argument mein aati hai.
- Foundry ke notes batate hain ki asal mein kitne objects bane.

> **Note:** Isi ko flyweight pattern kehte hain: share hone wala hissa object ke andar, har istemal ka apna hissa bahar.

## Hal tak pahuncho

### Example 1: kuch letters wala shaadi ka card

Serif mein s, i, t, a type karo, phir doosre page par s, i, a. Pehla page chaar glyphs cast karata hai. Doosra ek bhi nahi, kyunki teeno shelf par hain.

**Kyun ye example?** Doosra page dikhata hai ki glyphs shelf ke hain, page ke nahi.

### Brute force

Har baar `type` ke andar glyph cast karo. Draw hua text sahi hai, isliye kisi ko pata nahi chalta. Par 2000 letters par 2000 baar cast hota hai, aur do ek jaise letters par `same` no kehta hai.

### Optimal

Foundry se sirf shelf poochh sakta hai. Wo letter aur font ki jodi se glyph tak ka map rakhta hai aur jodi na mile to poochhta hai. Page references rakhta hai aur jagah ginta hai. Banana aur istemal karna alag hain, isliye kitne bhi pages ek shelf share kar sakte hain.

```text
 Page --------------> GlyphShelf --------> «interface» Foundry
 type, glyphAt, draw  get(letter, font)    cast(letter, font)
   |                       |                     |
   | 0..* in order         | one for each pair   | makes
   v                       v                     v
   +-------------------> Glyph <-----------------+
                         draw(place)
```

## Code likho

Ek `GlyphShelf` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) to type a letter hai aur extra space O(k) glyphs for k pairs, and a list of n references hai.

Aam galti: Zyada se zyada share karne ke liye map ko static field bana dena. Tab do foundries wale do shelves ke glyphs mil jaate hain, aur doosri foundry se kabhi poochha nahi jaata. Us object ke through share karo jo tumhe diya gaya hai.

**Jo ek jaisa hai use shared object ke andar rakho, aur jo alag hai use bahar se do.**
