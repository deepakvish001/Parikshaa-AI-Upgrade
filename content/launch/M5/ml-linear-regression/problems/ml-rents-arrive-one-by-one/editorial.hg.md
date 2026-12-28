## Samasya

**Flats aate-jaate rahen tab bhi least squares line sahi rakho, aur beech mein sawaalon ke jawab do.**

```text
Input     Output
1         wait
9 1       wait
? 3       120.000000000
+ 2 100   150.000000000
? 3       175.000000000
+ 4 140
? 3
+ 6 210
? 4
- 2 100
? 5
```

Do flats line tay kar dete hain, isliye size 3 par 120. Teesra flat use size 4 par 150 tak le jaata hai. Pehla jaata hai to line aakhri do se guzarti hai aur size 5 par 175 deti hai.

## Samasya samjho

- Har jawab un flats ka hai jo us pal kitaab mein hain.
- Sawaal se kitaab mein kuch nahi badalta.
- `d + 1` se kam flats `d + 1` weights tay nahi kar sakte, isliye jawab `None` hai.

> **Note:** Saare numbers poore hain aur sums 2 ki power 53 se neeche rehte hain, isliye floats unhe bilkul sahi rakhte hain. Flat jodkar baad mein hatane par koi nishaan nahi bachta.

## Hal tak pahuncho

### Example 1: ek feature ke sums

Flats (2, 100) aur (4, 140) se ginti 2, x ka jod 6, x ke squares ka jod 20, rents ka jod 240 aur x guna rent ka jod 760 banta hai. (2, 100) hatane par 1, 4, 16, 140 aur 560 bachte hain: bilkul flat (4, 140) ke sums.

**Kyun ye example?** Kitaab mein kitne bhi flats hon, paanch numbers poori kitaab ka kaam karte hain.

### Brute force

List rakho aur har sawaal par dobara fit karo. 10,000 flats aur 10,000 sawaal hon to 100 million rows padhni padti hain, Python mein bahut dheema.

### Optimal

Features ke aage 1 lagakar `a` banao. Flat jodne par `S` mein `a` guna `a` ki table aur `v` mein `a` guna rent judta hai. Hatane par wahi ghatta hai. Sawaal par `S` ke kone wali ginti dekho, chhota system solve karo aur weights lagao.

## Code likho

Ek `RentBook` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(m * d^3) hai aur extra space O(d^2) hai.

Aam galti: Khaali kitaab ki pareshani se bachne ke liye `S` ke diagonal par chhota number rakhna. Wo har line ko hamesha ke liye thoda modta hai, aur jawab thode galat aate hain.

**Sums yaad rakho, rows nahi.**
