## Samasya

**`n` digits ke aise codes gino jinme har agla digit pichhle digit se ek L-shaped jump par ho.**

```text
Input   Output
2       20
```

`n = 2` par code ek start digit aur ek jump hai. Key 4 aur 6 ke 3 jumps hain, key 5 ke 0, aur baaki 7 keys ke 2. Total 20 hai.

## Samasya samjho

- Digits ka order matter karta hai: `16` aur `61` do alag codes hain.
- Digit dobara aa sakta hai, to `161` 3 digits ka code hai.
- Key 5 se koi jump nahi, isliye wo sirf `n = 1` par gina jaata hai.

> **Note:** Jawab modulo `1000000007` me chahiye, isliye har round ke jod ke baad reduce karo.

## Hal tak pahuncho

### Example 1: teen digits ke codes

Har digit par ek code se shuru karo. Ek jump ke baad key 4 aur 6 par 3 codes hain, key 5 par 0, aur baaki par 2. Ab `n = 3` lo. Digit 1 par 6 aur 8 se aate hain, to wahan 3 + 2 = 5. Sab digits ke liye aisa karne par total 46 aata hai.

**Kyun ye example?** Isse dikhta hai ki counts barabar nahi hain, to total ko bas double karne par 40 aata hai, jo galat hai.

### Brute force

Har code likh kar dekho. Har naye digit par codes ki ginti dugune se zyada hoti hai, to lagbhag 30 digits ke baad ye kabhi khatam nahi hota.

### Optimal

Digit jodte waqt purane code ka sirf aakhri digit matter karta hai. Isliye same aakhri digit wale codes saath me gine ja sakte hain. 10 counts rakho. Har nayi lambai par digit `d` ki ginti un digits ki purani ginti ka sum hai jo `d` par jump karte hain. Nayi array lo, taaki purani aur nayi values mix na hon. `n - 1` rounds ke baad 10 counts jodo. Agar interviewer `n` ko `10^18` kar de, to jumps ko 10 by 10 matrix likho aur fast matrix power lagao.

## Code likho

Input padho, `countCodes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-knight-hops-on-keypad-run]]

Time complexity O(n) hai aur extra space O(1) hai.

Aam galti: usi array ko in place update karna, jisse nayi ginti usi round me dobara use ho jaati hai.

**Agar agla choice sirf aakhri choice par tikta hai, to har aakhri choice ki ek ginti rakho.**
