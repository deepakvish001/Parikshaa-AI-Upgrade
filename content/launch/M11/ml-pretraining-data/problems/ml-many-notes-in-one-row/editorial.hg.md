## Samasya

**Notes ko tay lambai ki rows mein aise bharo ki places, attention aur goals ek note se doosre mein kabhi na jaayein.**

```text
Input     Output
1         2
3 5       7 3 4 0 0
2 7 3     0 1 0 1 0
2 4 0     3 -1 0 -1 -1
3 9 9 8   1 2 1 2 0
          1 3 3 7 0
          9 9 8 0 0
          0 1 2 0 0
          9 8 -1 -1 -1
          1 2 3 0 0
          1 3 6 0 0
```

Row 0 mein 7 3 aur 4 0 hain aur ek khaali jagah. Word 3 par note khatam hota hai, isliye uska goal -1 hai, 4 nahi; word 4 phir jagah 0 se shuru hota hai.

## Samasya samjho

- Mask mein har row ki apni table hai, kyunki har row alag tarah se bhari hai.
- `-1` loss ko batata hai ki ye jagah chhodni hai.
- Khaali jagah row ke ant mein ho sakti hain, beech mein kabhi nahi.

> **Note:** Aisa leak koi error nahi deta, bas model thoda kharab banta hai.

## Hal tak pahuncho

### Example 1: 3 + 1 ki ek row

Notes 5 6 7 aur 8, 4 ki row mein. Note numbers: 0 0 0 1. Places: 0 1 2 0. Goals: 6 7 -1 -1. Aakhri jagah sirf khud ko dekhti hai, jabki uske pehle teen words hain.

**Kyun ye example?** Ek word wala note dikhata hai ki row mein baad mein hone se peeche dekhne ka haq nahi milta.

### Brute force

Jagahon ke har pair ke liye poochho ki dono ek hi note mein hain ya nahi. Ye 10 million tak Python steps hain.

### Optimal

Bharte waqt note ka number `owner` array mein likho, jahan kuch nahi wahan -1. `owner` ko column aur `owner` ko row maan kar compare karne se saari rows ki same-note table ek saath milti hai; neeche ka triangle aur "khaali nahi" mask poora karte hain. Goal wahan hai jahan agli jagah ka owner wahi ho.

## Code likho

Input padho, `fill_rows` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(R · width^2) hai aur extra space O(R · width^2) hai.

Aam galti: Notes ko words se pehchanna, 0 ya barabar words dhoondh kar. Asli words bharaai jaise dikh sakte hain, aur do notes barabar ho sakte hain.

**Yaad rakho ki har jagah kiski hai, har seema usi se nikalti hai.**
