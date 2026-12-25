## Samasya

**9 pm ke baad `limit` minutes se zyada late aane waale students ke naam capitals mein kaunse hain?**

```text
Input      Output
4 10       RAVI MEENA
ravi 25
asha 10
zoya -5
meena 11
```

Limit 10 hai, sirf 25 aur 11 usse upar hain, isliye register ke order mein `RAVI MEENA` print hota hai.

## Samasya samjho

- Minutes negative ho sakte hain, matlab student jaldi aaya.
- Answer register ka order aur repeats dono rakhta hai.

> **Note:** theek limit par aana allowed hai.

## Hal tak pahuncho

### Example 1: chhota register

Limit 5 lo aur entries `om 9`, `zoya 5`, `om 6`. Pehli test pass karti hai aur `OM` banti hai. Doosri 5 se upar nahi, isliye hat jaati hai. Teesri pass hoti hai aur phir `OM` banti hai. Answer `OM OM` hai.

**Kyun ye example?** isme strict test bhi dikhta hai aur repeat naam bhi.

### Brute force

Ek `for` loop, andar `if`, aur `name().toUpperCase()` ko `ArrayList` mein daalo. Ye sahi hai aur zyada se zyada 2000 entries par ek pass hai, bas chunna aur badalna ek hi body mein mil jaate hain.

### Optimal

`register.stream()` entries ek ek karke deta hai. `filter` ek test leta hai aur sirf pass hone waali entries aage jaati hain. `map` ek function leta hai aur har entry ko uske result se badal deta hai, to `Entry` ki stream `String` ki stream ban jaati hai. Aakhir mein `collect(Collectors.toList())` unhe usi order mein jama karta hai. Register khud nahi badalta.

## Code likho

Input padho, `lateNames` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: `>` ki jagah `>=` likhna, ya bina maange `sorted()` ya `distinct()` laga dena.

**`filter` chunta hai, `map` badalta hai, aur dono order rakhte hain.**
