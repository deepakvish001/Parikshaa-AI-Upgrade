## Samasya

**Note ka pehla number batao jo t ki search ka hissa nahi ho sakta.**

```text
Input               Output
6 45                5
80 20 60 30 70 45
```

Limits banti hain 80 se neeche, 20 se upar, 60 se neeche, 30 se upar. Phir 70, 30 se 60 ke bahar hai, position 5.

## Samasya samjho

- Tree anjaan hai; sirf padhne ka kram matter karta hai.
- Har padhai baad walon ke liye ek range chhodti hai.
- `t` ke baad kuch nahi padha ja sakta.

> **Note:** Koi number theek pehle wale se mel kha sakta hai aur phir bhi bahut purani limit tod sakta hai.

## Hal tak pahuncho

### Example 1: purani limit tooti

t = 50 aur note 90 10 95. 90 ke baad sab 90 se neeche. 10 ke baad 10 se upar. 95, 10 se upar hai par 90 se neeche nahi, to jawab 3.

**Kyun ye example?** Sirf padosi jaanchne se ye pass ho jaata.

### Brute force

Har number ko pehle ke har number se milao. 100000 numbers par karib 5 billion checks.

### Optimal

low = 0 aur high = 1000001 se shuru karo. Har number ko reject karo agar t pehle padha ja chuka ho ya wo strictly andar na ho. t se chhota ho to naya low, bada ho to naya high.

## Code likho

Input padho, `firstBad` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:parcel-register-first-impossib-run]]

Time complexity O(m) hai aur extra space O(1) hai.

Aam galti: dono limits ki jagah sirf pichhla number rakhna.

**Search ka raasta ek range hai jo sirf sikudti hai.**
