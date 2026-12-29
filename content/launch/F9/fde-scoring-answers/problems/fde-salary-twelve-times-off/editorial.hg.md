## Samasya

**Har padhe hue number ko field ke hisaab se right, unit ki gadbad, zyada, kam ya missing mein daalo.**

```text
Input
1
{"rules": {"experience": {"abs": 2, "pct": 5}, "salary": {"abs": 0, "pct": 5}}, "rows": [{"field": "experience", "key": 36, "read": 35}, {"field": "salary", "key": 50000, "read": 600000}, {"field": "salary", "key": 40000, "read": 43000}, {"field": "salary", "key": 30000, "read": null}]}

Output
{"experience": {"high": 0, "low": 0, "missing": 0, "right": 1, "unit": 0}, "salary": {"high": 1, "low": 0, "missing": 1, "right": 0, "unit": 1}}
```

35 mahine kaafi close hain, 600000 barah guna 50000 hai, 43000 allowed 42000 se upar hai, aur ek salary missing hai.

## Samasya samjho

- `abs` chhote numbers mein kaam aata hai, `pct` bade numbers mein. Dono mein se ek kaafi hai.
- `unit` wali galtiyon ka kaaran ek hi hai, isliye prompt ki ek line sabko theek kar sakti hai.
- `high` aur `low` alag rakhne se dikhta hai ki reader ek taraf jhukta hai ya nahi.

> **Note:** Limits customer se poochho. Number kitna galat chalega, ye uska faisla hai, programming ka sawaal nahi.

## Hal tak pahuncho

### Example 1: 7 mahine ki ek job

Rule: abs 1, pct 10. Key 7 ka das percent 0.7 hai, par abs 1 allow karta hai, isliye 8 right hai. 9 to 2 door hai: high. 84 theek 12 guna 7 hai: unit.

**Kyun ye example?** Yahan absolute limit faisla karti hai, jabki akela percent mana kar deta.

### Brute force

Exact fractions se sabse chhota aur sabse bada allowed number nikalo aur dekho reading kahan hai. Ye sahi hai, par limits ke teen jode aasaani se mil jaate hain.

### Optimal

`close(r, k)` poore numbers mein likho aur use reading, barah guna reading aur barah guna key ke liye call karo. Diye gaye kram mein verdicts dekho aur gino. Har row mein bas kuch hi kadam hain.

## Code likho

Input padho, `number_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(rows) hai aur extra space O(fields) hai.

Aam galti: Percent padhe hue number ka lena. Tab 100000 ki jagah 111000 khud ko 11100 ki jagah de deta hai aur paas ho jaata hai.

**Doori sach se naapo, aur galat unit ko galat number se alag rakho.**
