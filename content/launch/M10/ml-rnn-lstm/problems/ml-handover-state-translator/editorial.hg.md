## Samasya

**Har line ko ek state mein padho, usse word dar word likho jahan flag tay kare ki andar kya jaaye, aur mean loss aur picks return karo.**

```text
Input       Output
1           0.873081
2 2 2 1     2 1
2 1 3 1 0   2 -1
2 1
2 1
0 1
1 0
1 1
1 2
1 0
1 1
1
-1
1
0.5
0
0
2
1
1
1
0
1 0 -1
0 0.5 0
```

Row 1 apna pehla pick hi andar leti hai kyunki uska flag 0 hai, aur row 2 mein ek hi asli target jagah hai, isliye teen jagahon ka mean hai.

## Samasya samjho

- Reader aur writer ka size `H` ek hi hai, kyunki state ek se doosre ko jaati hai; word tables alag ho sakti hain.
- Pehla flag dekha nahi jaata, kyunki jagah 0 par hamesha start word jaata hai.
- `picks` mein writer ke chune words hain, andar diye gaye words nahi.

> **Note:** Hamesha sahi word dene se training shaant rehti hai, par writer sambhalna nahi seekhta. Flags ka mix use abhyaas karne deta hai.

## Hal tak pahuncho

### Example 1: ek galat pick

Sahi line A B hai. Jagah 0 par writer C chunta hai. Flag 1 ho to jagah 1 ko A milta hai; flag 0 ho to C milta hai. Dono mein jagah 1 ki tulna B se hoti hai, aur jagah 0 A chhodne ka daam pehle hi de chuki hai.

**Kyun ye example?** Ye sahi word ke do kaam alag karta hai: andar jaana, aur tulna mein aana.

### Brute force

Har row ko akele plain lists mein karo. Ye sahi hai, par 80 state numbers ke saath 48,000 steps plain Python mein bahut der lete hain.

### Optimal

Reader columns par chalta hai aur jahan row khatam ho gayi wahan purani state rakhta hai. Writer `own` rakhta hai, yaani pichhli jagah ke picks, aur flag column par ek `where` andar jaane wale words banata hai. `exp` se pehle sabse bada score ghatao. Sirf live rows ka loss jodo aur ant mein target lengths ke sum se divide karo.

## Code likho

Input padho, `handover` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(N (S + M) H (D + G + H + K)) hai aur extra space O(N (H + K + M)) hai.

Aam galti: Pehle row dar row average lena. Tab chhoti row ka word lambi row ke word se zyada gina jaata hai.

**Flag tay karta hai ki andar kya jaaye; loss hamesha sahi word tay karta hai.**
