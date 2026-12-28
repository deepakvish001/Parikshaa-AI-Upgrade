## Samasya

**Batao kaunse naye meter kharab honge, jab purani rows ke kuch columns kharabi ke baad hi bhare gaye the.**

```text
Input                 Output
1 106                 1 0 1 0
10 4 4
-4 -3 2 25
0 -3 1 32
-4 -3 -5 33
1 -3 1 32
-5 2 1 22
-4 3 2 24
-4 3 3 22
1 -3 -3 33
2 2 1 23
1 2 -5 32
0 1 1 1 0 0 0 1 0 1
1 -3 -4 0
-5 2 2 0
1 -4 -5 0
-6 2 3 0
```

Column 4 purani rows par perfect hai aur saari nayi rows par 0, isliye hataya jaata hai. Baaki teen columns 1, 0, 1, 0 par ek mat hain.

## Samasya samjho

- Purani rows hi kharab column ko pakadwa deti hain, kyunki wahan wo hadd se zyada achha hai.
- Aise column kai ho sakte hain, ya ek bhi nahi, aur wo answer ke saath ghat bhi sakte hain.
- Scale karne ka mean aur spread sirf purani rows se aata hai.

> **Note:** Asli kaam mein sabse achhi jaanch ek sawaal hai: "Kya ye value us pal tak hoti hai jab hume predict karna hai?"

## Hal tak pahuncho

### Example 1: do column haath se

Purane answers 0, 0, 1, 1. Column P 2, 3, 8, 9 hai: 3 ke baad ka cut 4 mein se 4 sahi. Column Q 5, 1, 4, 9 hai: sabse achha cut 4 mein se 3 sahi. Agar P baad mein bhara gaya aur nayi row mein P = 0, Q = 8 hai, to P 0 kehta hai aur Q 1. Sirf Q ki baat maani jaayegi.

**Kyun ye example?** Jo column zyada yakeen dilata hai, shak usi par karna hai.

### Brute force

Har column ko akela ek cut se parkho, jo zyada hi achhe hon unhe hatao, aur baaki har column ko uske dono class averages ki doori ke hisaab se vote karne do.

### Optimal

Column ko sort karo aur us par answers ka running sum chalao. Isse saare cuts ka score ek saath milta hai, aur `n` minus wo score ulti disha ka hai. 100 mein 90 se upar ka har column hatao. Baaki ko purani rows se scale karo aur least squares se -1 aur 1 par weights fit karo. Sum ka sign hi prediction hai. Bade tests par 100 mein se 90 se zyada nayi rows sahi nikalti hain.

## Code likho

Input padho, `predict_new` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d * n log n + n * d^2) hai aur extra space O(n * d) hai.

Aam galti: Sirf sabse achha column hatana. Agla leaked column uska vazan le leta hai, aur kuch nahi sudharta.

**Jab column itna achha ho ki yakeen na aaye, to poochho ki wo kab bhara gaya.**
