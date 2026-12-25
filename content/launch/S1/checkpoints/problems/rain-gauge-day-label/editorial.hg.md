## Samasya

**Dono rain readings jodo aur total ka label print karo.**

```text
Input   Output
7 5     GOOD
```

Readings 7 aur 5 hain, to total 12 hai. Ye zero nahi, 10 se upar hai aur 50 se upar nahi, to label `GOOD` hai.

## Samasya samjho

- `a` subah ki baarish hai aur `b` shaam ko dikhi nayi baarish.
- Limit wala number neeche wale label me jaata hai: 10 `LIGHT` hai aur 50 `GOOD`.
- Theek ek word print hota hai.

> **Note:** Dono readings ko alag-alag label mat do. Sirf total maayne rakhta hai.

## Hal tak pahuncho

### Example 1: fuhaar aur toofan wala din

Subah 30 aur shaam ko 21 lo. Total 51 hai. Ye zero nahi. Zyada se zyada 10 nahi. Zyada se zyada 50 bhi nahi. To bacha hua label `HEAVY` hi hai. Shaam ko 20 hota to total 50 aur label `GOOD` hota.

**Kyun ye example?** Total limit se ek kadam aage hai, to comparison signs ki jaanch ho jaati hai.

### Brute force

Millimetre ek-ek karke gino aur limit paar hone par label badlo. Chhoti readings par chalta hai, par zaroorat se bahut lamba hai.

### Optimal

Pehle jodo. Phir sabse chhoti range se upar ki taraf check karo: kya total zero hai, kya zyada se zyada 10 hai, kya zyada se zyada 50 hai. Checks kram me hain, isliye doosre check ko pehle se pata hai ki total zero nahi, aur teesre ko ki wo 10 se upar hai. To har condition me sirf upari limit chahiye. Jo sab me fail ho wo heavy hai.

## Code likho

Input padho, `dayLabel` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rain-gauge-day-label-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: Jahan range 10 tak jaati hai wahan `< 10` likhna. Doosri galti alag-alag `if` lagana hai, jisse ek se zyada word print ho sakte hain.

**Ranges ko kram me rakho aur pehle sach test ko faisla karne do.**
