## Samasya

**Counters par kis order mein jaayein ki aakhri charge sabse kam ho?**

```text
Input       Output
2 10        bag weigh
weigh 1 5   26
bag 2 1
```

Pehle bag par charge 21 aur phir 26 hota hai; doosra order 31 deta hai, isliye bag pehle.

## Samasya samjho

- Har order `x` ko same product se multiply karta hai, isliye sirf juda hua hissa alag hota hai.
- Barabar charge mein names ki list faisla karti hai.
- Numbers 64 bits se bahut bade hain, jinhe Python exact rakhta hai.

> **Note:** float lagbhag 16 digits rakhta hai, aur `p` mein 19 tak hain.

## Hal tak pahuncho

### Example 1: do padosi

Counters A `(3, 2)` aur B `(2, 5)` aur charge `c` lo. Pehle A phir B: `(3c + 2) * 2 + 5 = 6c + 9`. Pehle B phir A: `(2c + 5) * 3 + 2 = 6c + 17`. To A pehle jaayega, `c` kuch bhi ho: 2 * 1, 5 * 2 se kam hai.

**Kyun ye example?** abhi ka charge cancel ho jaata hai, isliye ek comparison kisi bhi padosi pair ka faisla kar deta hai.

### Brute force

Saare orders try karo aur sabse achha rakho. Chhote `n` par answer pakka karta hai, par `12` counters par hi 479001600 orders hain aur `n` `500` hai.

### Optimal

Padosi `a` aur `b` mein `a` pehle jaaye jab `p_a * (m_b - 1) < p_b * (m_a - 1)`. Ye `p / (m - 1)` ka comparison hai bina division ke, isliye sirf jodne wale counters (`m = 1`) apne aap aakhir mein aate hain. Rule consistent hai, isliye isse sort karne par best order milta hai. Dono taraf barabar hon to swap se kuch nahi badalta, aur chhota name pehle jaata hai. `cmp_to_key` comparison ko sort key banata hai, aur `reduce` charge ko counters se guzarta hai.

## Code likho

Input padho, `best_order` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: float `p / (m - 1)` se sort karna, jo alag bade values ko barabar bata deta hai.

**Agar do padosi swap karke pata chale ki kya behtar hai, to wahi test tumhara sort order hai.**
