## Samasya

**Wo sabse jaldi wala second nikalo jab saari plates khayi ja sakti hain.**

```text
Input   Output
2 10    27
2 15
5 4
```

Pehle plate 2 uthao to 9 par khatam, phir plate 1 second 12 par uthti hai aur 27 par khatam. Doosra order 29 par khatam hota hai.

## Samasya samjho

- Plate `i` sirf `d[i] + kL` wale seconds par uthti hai.
- Free moment `t` se intezaar `(d[i] - t) mod L` hai.
- `L` 1 ho to kabhi intezaar nahi hota.

> **Note:** C++, Java aur JavaScript me khaane ka time jodne se pehle dekho ki remainder negative na ho.

## Hal tak pahuncho

### Example 1: baal baal chooki plate

`L` 10 lo, plates (0, 4) aur (3, 1). Plate 1 pehle 4 par khatam, to plate 2 chhoot gayi aur 13 par aati hai: end 14. Plate 2 pehle 4 par khatam, phir plate 1 second 10 par: end 14 hi.

**Kyun ye example?** Ek second se plate chhootna lagbhag poora round le leta hai, isliye local chunav risky hain.

### Brute force

Plates ka har order try karo. 16 plates ke karib 20 trillion orders hain.

### Optimal

`done[set]` wo sabse jaldi second hai jab theek ye plates khayi ja chuki hain. Jaldi free hona kabhi bura nahi: aap bas intezaar kar sakte ho, to set ka sirf sabse jaldi time matter karta hai. Plate `i` jodne ke liye `(d[i] - t) mod L` second ruko aur `e[i]` tak khao. Har set apne source sets se bada number hai, to masks ko badhte kram me chalo. Jawab poore set ki value hai.

## Code likho

Input padho, `lastBite` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:food-court-revolving-counter-p-run]]

Time complexity O(2^n · n) hai aur extra space O(2^n) hai.

Aam galti: greedy se wo plate lena jo sabse pehle aa rahi hai. Wo lambi ho sakti hai aur behtar plate chhuda sakti hai.

**Jab intezaar kabhi nuksaan na kare, to har set ka sirf sabse jaldi finish time rakho.**
