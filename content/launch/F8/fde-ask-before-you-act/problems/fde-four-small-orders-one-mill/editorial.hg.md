## Samasya

**Agent ko tab tak faisla karne do jab tak is mill aur din ke uske apne orders limit ke andar rahein.**

```text
Input
1
{"usual": 2500000, "limits": {"Godavari Oil": 5000000}, "orders": [{"day": "2026-10-05", "mill": "Kisan Sugar", "lines": [{"bags": 10, "rate": 200000}], "gst": 5}, {"day": "2026-10-05", "mill": "New Rice Mill", "lines": [{"bags": 20, "rate": 150000}], "gst": 0, "freight": 80000}, {"day": "2026-10-05", "mill": "Godavari Oil", "lines": [{"bags": 20, "rate": 150000}, {"bags": 5, "rate": 100000}], "gst": 5}]}

Output
["agent", "owner", "agent"]
```

Teen mills ke teen order, isliye har ek akela hai. Tel wali mill ki apni, badi limit hai, baaki do ki usual limit.

## Samasya samjho

- Jod mill aur din dono ka milkar hota hai.
- Usme sirf wo orders hain jo agent ne tay kiye.
- Cost mein freight aur tax bhi hai, jaise bill mein hota hai.

> **Note:** Kai teams poore din ke saare suppliers par bhi ek limit lagati hain. Wo yahi jod hai, bas key alag hai.

## Hal tak pahuncho

### Example 1: ek ladka jo nukkad ki dukaan par bina poochhe din mein ₹50 kharch kar sakta hai

Limit 1000. 700 ka order: agent ka, jod 700. 400 ka order 1100 banata: owner ka, jod 700 hi rehta hai. 300 ka order theek 1000 banata hai: agent ka.

**Kyun ye example?** Ye dikhata hai ki owner ke paas gaya order uske baad wale chhote order ka raasta band nahi karta.

### Brute force

Har order ke liye usi mill aur din ke pichhle saare order dobara jodo. Jawab sahi aate hain, par kaam orders ki ginti ke square ke hisaab se badhta hai.

### Optimal

`(mill, day)` se akele kharch kiye paise tak ek dict rakho. Cost nikalo, `get(mill, usual)` se limit padho, naya jod milao, aur use tabhi rakho jab faisla agent kare.

## Code likho

Input padho, `who_decides` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) per case hai aur extra space O(n) hai.

Aam galti: `limits.get(mill) or usual` likhna. Jis mill par owner sabse zyada nazar rakhna chahta hai, usi ko phir usual limit mil jaati hai.

**Jo limit ek minute pehle ka kharch bhool jaaye, wo limit nahi hai.**
