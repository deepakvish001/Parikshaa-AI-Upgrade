## Samasya

**Har connection ya katne ke baad batao ki pipe ke kitne pieces kaam me hain.**

```text
Input   Output
5       3
+ abc   4
+ abd   3
- abc   5
+ xy    2
- abd
```

`abc` se 3 pieces bante hain. `abd`, `a` aur `b` share karta hai aur ek jodta hai. `abc` hatane se sirf uska aakhri piece khaali hota hai.

## Samasya samjho

- Piece kisi jude raaste ki ek alag shuruaat hai.
- Ek hi raaste wale ghar alag-alag gine jaate hain.
- Katne wali line hamesha kisi jude ghar ki hoti hai.

> **Note:** Trie ka ek node ek piece hai. Jab tak uska count 0 se upar hai, wo zameen me hai.

## Hal tak pahuncho

### Example 1: ek sadak par do ghar aur tank ke paas teesra

`gali` jodo, 4 pieces lage. `gaon` jodo, wo `ga` share karta hai aur 2 jodta hai, to 6. `g` jodo, kuch naya nahi laga. Ab `gali` hatao: sirf `l` aur `i` jaate hain, 4 bachte hain.

**Kyun ye example?** Chhota raasta `g` koi pipe nahi jodta, par pehle piece ka user phir bhi hai.

### Brute force

Har badlav ke baad saari shuruaaton ka set dobara banao. 40000 badlav par ye billions of steps hain.

### Optimal

Trie rakho jisme har node par us se guzarne wale jude gharon ka count ho. `+` par raaste ke counts badhao; jo node 1 par aaye wo ek piece jodta hai. `-` par ghatao; jo node 0 par gire wo ek piece hatata hai. Har badlav ke baad chalta total print karo.

## Code likho

Input padho, `pipePieces` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:water-pipe-pieces-after-each-h-run]]

Time complexity O(total letters) hai aur extra space O(total letters) hai.

Aam galti: raaste ke saare letters total se ghata dena, jabki pehla hissa abhi doosre ghar use karte hain.

**Har node ke users gino, aur sirf wo pal dekho jab count zero se hata ya zero hua.**
