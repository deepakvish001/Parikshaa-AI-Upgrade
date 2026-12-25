## Samasya

**Note mein likhe har amount ko kaise gino, jodo aur uski jagah batao?**

```text
Input                  Output
2                      2 520 5
paid Rs500 and Rs 20   0 0 -1
Hrs5 worked, no cash
```

Note 1 ke amounts 500 aur 20 hain, to count 2 aur sum 520; pehla `R` chhatha character hai, index 5. Note 2 mein koi amount nahi.

## Samasya samjho

- `Rs` aur digits ke beech zyada se zyada ek space.
- `Rs` se pehle letter ya digit ho to wo amount nahi.

> **Note:** poochhi gayi position `R` ki hai, number ki nahi.

## Hal tak pahuncho

### Example 1: jaal ke beech ek asli amount

`3hrs Rs 90` lo. `rs` par letter chhota hai, to kuch nahi hota. Pattern ko `Rs 90` index 5 par milta hai: `R` se pehle space hai, isliye word boundary hai. Group `90` hai, to result count 1, sum 90, index 5.

**Kyun ye example?** isme asli amount se pehle ek milta julta word hai.

### Brute force

Har position try karo, do letters aur unse pehle wala character check karo, ek space chhodo, digits padho. Chalta hai, par har index khud sambhalna padta hai.

### Optimal

`\b` ke saath pattern `Rs ?([0-9]+)` ek amount ko batata hai. `\b` ka matlab hai ki `R` se theek pehle koi letter ya digit na ho. `re.findall` har match ka group deta hai, jisse count aur `int` ke baad sum mil jaata hai. Positions wo nahi deta, isliye usi pattern se `re.search` chalao aur `start()` padho. Pehle `None` check karo.

## Code likho

Input padho, `read_note` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total length) hai aur extra space O(number of amounts) hai.

Aam galti: pehle amount ke liye `re.match` lagana; wo sirf note ke shuru mein dekhta hai.

**`findall` values jama karta hai, `search` jagah batata hai.**
