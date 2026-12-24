## Samasya

**City 1 se city n tak airline rule maan kar kam se kam flights batao.**

```text
Input   Output
6 6 2   4
1 2 1
2 3 1
3 6 1
2 5 2
5 3 1
4 6 2
```

Chhote safar me airline 1 ki teen lagataar flights chahiye, jo 2 se zyada hain. City 5 se jaane par beech me airline 2 aati hai, to 4 flights chal jati hain.

## Samasya samjho

- Flights ek rang wali one-way edges hain; rang airline hai.
- Rule sirf lagataar flights ko dekhta hai.
- City dobara ja sakte hain, silsila badalne ke liye zaroorat pad sakti hai.

> **Note:** Wahi city, par alag aakhri airline ya silsila, ek alag haalat hai. Isliye search ke nodes cities nahi hain.

## Hal tak pahuncho

### Example 1: chhota raasta jo band hai

k = 1 lo, flights 1-2 airline 1, 2-3 airline 1, 2-4 airline 2 aur 4-3 airline 1, aur goal city 3. Do flight wala safar airline 1 dohrata hai. Safar 1, 2, 4, 3 me 1, 2, 1 hai, to jawab 3.

**Kyun ye example?** Isse dikhta hai ki cities ke hisaab se sabse paas wala raasta hamesha allowed nahi hota.

### Brute force

Har city ke saath pichhli k airlines ki poori list yaad rakho. k = 10 par har city ki 59049 tak lists banti hain, bahut zyada.

### Optimal

Aage kya aa sakta hai, ye sirf aakhri airline aur uske silsile ki lambai se tay hota hai. (city, airline, silsila) par level by level search karo. Usi airline ki flight silsila + 1 deti hai, aur k se paar ho to chhod do; doosri airline silsila 1 karti hai. Har state ek baar mark karo. City n wali pehli state jawab deti hai.

## Code likho

Input padho, `fewestFlights` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:flights-same-airline-run-limit-run]]

Time complexity O((n + m) · 3 · k) hai aur extra space O(n · 3 · k) hai.

Aam galti: sirf city ko visited mark karna. Pehli baar lamba silsila ho sakta hai, jabki baad wala aage badh sakta tha.

**Jab rule pichhli baaton par ho, to node me utni hi history daalo jitni zaroori ho.**
