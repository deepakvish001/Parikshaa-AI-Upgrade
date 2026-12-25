## Samasya

**Un closed lanes ko gino jo har view point use karein, har pump se bachein aur aadhe chakkar ke baad waisi hi dikhein.**

```text
Input   Output
4 3     2
..*
...
...
...
```

Upar right wala plot use hona hi hai. Is khet ke chaar symmetric loops me se sirf bahar wali ring aur `(0, 0)` aur `(3, 2)` ke bina wala loop use use karte hain.

## Samasya samjho

- Ghumav `(i, j)` ko `(r - 1 - i, c - 1 - j)` par bhejta hai, isliye upar wala hissa neeche wala tay kar deta hai.
- Upar wale hisse ke plot par do signs hain: apna aur partner ka.
- Lane ek loop honi chahiye, kai nahi.

> **Note:** Lane ko beech paar karna hi hai. Sirf upar wale hisse ka loop apni copy bhi saath laayega.

## Hal tak pahuncho

### Example 1: beech me chaar khule ends

4 columns lo, aur upar wala hissa tukde 0-1 aur 2-3 par khatam ho. Ghume hue pairs 3-2 aur 1-0 hain. End 0 se hum 1 par, phir neeche, aur do ends ke baad wapas 0 par: do loops. Tukde 0-3 aur 1-2 ke saath bhi yahi hota hai, isliye wo state bhi kuch nahi ginti.

**Kyun ye example?** Dono me saare ends fit hote hain, phir bhi ek lane nahi banti.

### Brute force

Saare closed loops par chalo aur har ek ko test karo. 8 by 8 khet me hi loops bahut zyada hain.

### Optimal

Upar ki `r / 2` rows ke plots par chalo. Tukdon ke khule ends ko brackets ki tarah rakho: 1 kholta hai, 2 usi tukde ko band karta hai. Plot tukda shuru karta hai, end ko aage le jaata hai, ya do tukde jodta hai; loop kabhi band nahi karta. Beech me upar wale hisse ka end `j` neeche wale ke end `c - 1 - j` ki jagah hai. Ends chipkao aur ghoomo: state tab ginti hai jab chakkar me saare ends milein. Odd `r` me beech wali row dono hisson ke beech hai: left se chalo, aur har akela end right me agle akele end tak jaata hai.

## Code likho

Input padho, `countLanes` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:saffron-lane-same-after-half-t-run]]

Time complexity O(r · c · S), S ≤ 835 states hai aur extra space O(S) hai.

Aam galti: sirf ye dekhna ki ends fit hote hain. Tab jagah badalne wale do loops ek lane gine jaate hain.

**Symmetry ho to ek aadha hissa solve karo aur use uski apni image se chipkao.**
