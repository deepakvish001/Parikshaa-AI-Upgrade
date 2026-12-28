## Samasya

**Har judge ke liye pakki jeet aur seat ki jeet gino, phir dono shares ko sahi share aur jhukaav mein baanto.**

```text
Input      Output
1          1 1 1 0.562500 0.062500
2 4        1 0 2 0.750000 0.250000
1 1 0 2
1 1 1 -1
2 1 2 1
1 1 2 2
```

Judge 1 naye helper ko seat 1 par sab kuch deta hai par seat 2 par sirf aadha. Sahi share beech mein hai, 0.75, aur jhukaav 0.25.

## Samasya samjho

- Round 2 mein naya helper faisle `2` par jeetta hai.
- `-1` haar nahi hai: wo points aur ginti dono se bahar hai.
- Tie aadha point hai par kisi seat ki jeet nahi.

> **Note:** Ek hi seat do baar jeete, aisi bahut jodiyan chetavni hain. Wo faisle judge ke baare mein batate hain, helpers ke baare mein kuch nahi.

## Hal tak pahuncho

### Example 1: saaf jhukaav wala judge

Round 1 mein 8 jawab aur 6 points hain: 0.75. Round 2 mein 2 jawab aur 1 point: 0.5. To w = 0.625 aur b = 0.125. Ek dher mein 10 mein se 7 = 0.7 milta, jo naye helper par zyada meherbaan hai.

**Kyun ye example?** Dono rounds ki size alag hai, aur tabhi dher shares ke mean se alag hota hai.

### Brute force

Jodi dar jodi chalo, har faisle ka vijeta nikalo aur gino. Logic wahi hai, par 240,000 faisle ek ek karke kuch array steps se kahin zyada time lete hain.

### Optimal

Har sawaal poori table ka ek number se comparison hai, jise jodiyon par jod dete hain. Phir share 1 plus share 2 = 2w aur share 1 minus share 2 = 2b. Khaali round wale judges ko bachav ke liye 1 se divide karte hain aur `np.where` se badal dete hain.

## Code likho

Input padho, `judge_report` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(J n) hai aur extra space O(J n) hai.

Aam galti: Dono rounds ke jawab ek dher mein daalna. Jhukaav tabhi katta hai jab dono rounds ka vazan barabar ho.

**Seat badlo, har round ka share alag nikalo, aur dono ka average lo.**
