## Samasya

**Har start square ke liye sabse kam chips batao jinse Asha pakka pyaada square `n` tak laati hai.**

```text
Input    Output
5 6 15   12 12 -1 8 0
1 2
2 4
2 3
4 3
4 2
4 5
```

Square 4 se goal (zaroorat 0) aur dead end (zaroorat 16) par ja sakte hain, to use 8 chahiye. Square 2 ke aage zarooratein 8 aur 16 hain, to use 12 chahiye. Square 1 sirf square 2 par jaata hai, to use bhi 12.

## Samasya samjho

- Chips sirf haath badalte hain: Bunty ke paas hamesha `t` minus Asha ke chips hain.
- Asha pehle bolti hai, aur chaal lene ke liye Bunty ko strictly zyada bolna padta hai.
- Pyaada hamesha chalta rahe to Asha haari.

> **Note:** Jawab `t` bhi ho sakta hai: saare chips ho to wo hamesha khud chaal chal sakti hai.

## Hal tak pahuncho

### Example 1: aadha jo poora number nahi hai

`t` 10 lo. Ek square ke aage zarooratein 0 aur 11 hain. Jod 11 hai, aur uska aadha neeche round karke 5. Asha 5 chips me 5 bolti hai. Bunty ke paas sirf 5 chips hain, to wo 6 nahi bol sakta.

**Kyun ye example?** Isse dikhta hai ki neeche round kyun karte hain: Bunty ko uski bid se ek chip zyada dena padta hai.

### Brute force

Saari bids aur jawab try karke square aur chips ki har jeetne wali jodi mark karo, baar baar. 2000 squares aur 200 chips me ek hi round billions steps hai.

### Optimal

`low` aur `high` ek arrow aage ki sabse chhoti aur sabse badi zaroorat hain. Bid `b` maani gayi to uske paas `chips - b` bachte hain, jo kam se kam `low` hone chahiye. Bunty zyada bole to uske paas kam se kam `chips + b + 1` hote hain, jo kam se kam `high` hone chahiye. Dono jodo: `chips` kam se kam `(low + high) / 2` ho, neeche round karke. Hopeless squares ki zaroorat `t + 1` us Bunty ko bhi sambhal leti hai jiske paas zyada bolne ke chips nahi. Circles me `t + 1` se shuru karo aur queue se zarooratein ghatao. Ek square zyada se zyada `t + 1` baar girta hai, to saara kaam karib `(n + m) · t` hai.

## Code likho

Input padho, `fewestChips` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:pawn-walk-open-chip-bids-run]]

Time complexity O((n + m) · t) hai aur extra space O(n + m) hai.

Aam galti: saari zarooratein 0 se shuru karna. Tab hamesha chalne wala pyaada khud ko sahara deta hai aur jeet gina jaata hai.

**"Kaun kitne me jeetta hai" ko har square ke ek number me badlo, aur use hopeless side se dhoondho.**
