## Samasya

**Tay karo ki hawa aur mausam patang udane dete hain ya nahi.**

```text
Input        Output
15 10 25 0   YES
```

Hawa 15 hai, jo 10 se kam nahi aur 25 se zyada nahi. Rain value 0 hai. Teeno checks pass hote hain, to jawab `YES` hai.

## Samasya samjho

- `w` abhi ki hawa ki speed hai.
- `low` aur `high` sabse chhoti aur sabse badi achchhi speed hain, dono chalti hain.
- `rain` sirf `0` ya `1` hai.

> **Note:** Range ke dono sire achchhe maane jaate hain.

## Hal tak pahuncho

### Example 1: ek hawa wali shaam

`w = 30`, `low = 12`, `high = 30` aur `rain = 0` lo. Kya 30 kam se kam 12 hai? Haan. Kya 30 zyada se zyada 30 hai? Haan, kyunki barabar chalta hai. Baarish nahi hai? Haan. To jawab `YES` hai. Hawa 31 hoti to doosra check fail hota aur jawab `NO` hota.

**Kyun ye example?** Hawa theek upari limit par hai, jahan galat sign jawab badal deta hai.

### Brute force

`low` se `high` tak har achchhi speed par chalo aur `w` dhundho. Sahi hai, par jo sawaal do comparisons se hal ho jaata hai uske liye bahut steps lagte hain.

### Optimal

Teen alag baatein check karni hain: hawa kam se kam `low` hai, hawa zyada se zyada `high` hai, aur baarish nahi hai. Patang tabhi udegi jab teeno sach hon, isliye unhe AND se jodo. Ek bhi jhoothi ho to `NO` print karo.

## Code likho

Input padho, `canFly` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:kite-flying-wind-and-rain-run]]

Time complexity O(1) hai aur extra space O(1) hai.

Aam galti: `>=` aur `<=` ki jagah `>` aur `<` likhna. Tab limit ke barabar wali hawa mana ho jaati hai. Doosri galti checks ko OR se jodna hai, jo zaroorat se zyada haan bolta hai.

**Jab har niyam sach hona zaroori ho, to niyamon ko AND se jodo.**
