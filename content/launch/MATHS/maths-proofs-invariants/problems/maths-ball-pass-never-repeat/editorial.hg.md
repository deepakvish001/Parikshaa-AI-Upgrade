## Samasya

**Wo starting stalls gino jahan se pehla captain jeetta hai, aur sabse chhota batao.**

```text
Input   Output
6       2 1
1 2
1 3
1 4
4 5
4 6
```

Stall 1 aur 4 dono ek end stall se jude hain. A ball wahan le jaata hai aur B phans jaata hai. Chaaron end stalls haarte hain, to jawab 2 stalls hai, sabse chhota 1.

## Samasya samjho

- Jis stall par ball rah chuki hai, wahan wapas nahi ja sakti.
- Raaste ek tree banate hain, to ball kisi doosre raaste se wapas nahi aa sakti.
- Ek hi stall ho to A chal nahi sakta, aur jawab `0 0` hai.

> **Note:** Kaun jeetega, ye sirf is par depend karta hai ki ball kahan hai aur kis raaste se aayi.

## Hal tak pahuncho

### Example 1: chaar ki line

Line 1-2-3-4 lo. 1 se ek hi raasta hai jisme teen chaalein hain, to aakhri chaal A ki hai. 2 se A 1 par jaata hai aur B chal nahi sakta. Stall 3 aur 4 iske mirror hain. Chaaron starts jeette hain.

**Kyun ye example?** Yahan end stall bhi jeetta hai. Ek fix root se sirf neeche dekhkar aise case chhoot sakte hain.

### Brute force

Har stall se poora game search karo. Ek search poora tree ghoomti hai, to saare starts ka kharcha `n` guna `n`, sabse bade tree me kuch billion.

### Optimal

`v` se `w` par chaal theek tab jeetti hai jab `w` ke paas `v` ke alawa kisi padosi par jeetne wali chaal nahi. Tree ko stall 1 se latkao. Leaves se upar, har stall ki children wali jeetne wali chaalein gino. Upar se neeche, parent wali chaal tab jeetti hai jab is child ko chhodkar parent ke paas koi jeetne wali chaal nahi. Use jod do. Jin stalls ki ginti 0 se zyada hai, wahan se A jeetta hai. Pairing ki bhasha me: agar alag alag raaston ka har sabse bada set start ko use karta hai, to A pairs par chalta hai aur B ke paas chaal pehle khatam hoti hai.

## Code likho

Input padho, `winningStalls` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:maths-ball-pass-never-repeat-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: stall 1 ko root bana kar bhool jaana ki ball root ki taraf bhi ja sakti hai.

**Nayi jagah wale game me pairs socho: jo hamesha apne partner par ja sake, wo jeetta hai.**
