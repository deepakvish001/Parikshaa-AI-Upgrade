## Samasya

**Guards aise rakho ki har zaruri jagah par nazar rahe aur kul kharcha sabse kam ho.**

```text
Input          Output
6              6
10 3 3 2 2 9
1 0 0 1 1 1
1 1 2 2 3
```

Jagah 2 aur 3 ke guards 3 rupaye ke hain. Jagah 2 wala jagah 1, 4 aur 5 dekhta hai, aur jagah 3 wala jagah 6, to 6 me saari zaruri jagah cover hain.

## Samasya samjho

- Guard sirf apni jagah aur seedhe neighbours dekhta hai.
- `need` 0 wali jagah bina nazar reh sakti hai, par guard wahan khada ho sakta hai.
- Har jagah ka daam alag hai.

> **Note:** Daam alag hain, to guard ko jitna ho sake upar rakhna hamesha sahi nahi.

## Hal tak pahuncho

### Example 1: teen jagahon ki line

Line 1, 2, 3 lo, daam 2, 9, 2, aur sirf jagah 1 aur 3 zaruri. Jagah 2 ka guard dono ko 9 me dekhta hai. Jagah 1 aur 3 ke guards 4 me. To jawab 4 hai.

**Kyun ye example?** Ek guard ginti me kam hai, par do sasta padte hain.

### Brute force

Guard jagahon ke saare sets aazmao. Har jagah ke saath ye dugna hota hai.

### Optimal

Har jagah ke teen kharche rakho: here (uspar guard), below (guard nahi, child dekh raha hai) aur none (na uspar na children par). Guard wala parent child ka koi bhi state le leta hai. Parent par guard na ho to child ka apna guard ho, neeche se nazar ho, ya use zarurat na ho. below ke liye kam se kam ek child par guard chahiye: ya pehle wale me tha, ya is child me. Jagah n se jagah 2 tak children milao. Jagah 1 par none tabhi chalega jab need 0 ho.

## Code likho

Input padho, `guardCost` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:theatre-aisle-guards-marked-sp-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: har jagah ko zaruri maan lena, jisse bina maange guards ka kharcha lagta hai.

**Jab node ko parent se seva mil sake, to ek state rakho jo parent ka intezar kare.**
