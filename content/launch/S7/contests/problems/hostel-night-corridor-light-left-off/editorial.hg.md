## Samasya

**Wo right aur neeche wale paths gino jo even switch tiles par pade aur kisi locked cell par na jaayein.**

```text
Input   Output
3 3     1
.S.
.#.
..S
```

Beech wala cell locked hai, to do paths hain. Sirf upar wale me switches even hain.

## Samasya samjho

- Pehla aur aakhri cell bhi gine jaate hain.
- Locked cell tak koi path nahi, aur uske paar bhi nahi ja sakte.
- Ginti modulo 1000000007 li jaati hai.

> **Note:** Matlab sirf is baat ka hai ki switches even hain ya odd, ginti ka nahi.

## Hal tak pahuncho

### Example 1: ek chhota floor

Rows `..` aur `S.` lo. Pehle cell par off 1 aur on 0. Uske right wala cell wahi copy karta hai. Neeche wala cell switch hai, to ginti badal jaati hai: off 0 aur on 1. Aakhri cell apne dono padosi jodta hai: off 1 aur on 1. To ek path sahi hai.

**Kyun ye example?** Dono paths me farq sirf switch ka hai, aur do ginti unhe alag rakhti hain.

### Brute force

Har path chalo aur uske switches gino. 500 by 500 floor par itne paths hain ki list kabhi nahi ban sakti.

### Optimal

Path kisi cell tak upar se ya left se aata hai. Har cell par light off wale aur on wale paths ki ginti rakho. Dono padosiyon ke jode jodo, aur cell switch ho to unhe swap karo. Locked cell ko do zero milte hain. Memory ke liye ek row ke jode kaafi hain, kyunki har row ko sirf upar wali row chahiye.

## Code likho

Input padho, `darkWays` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:hostel-night-corridor-light-le-run]]

Time complexity O(r · c) hai aur extra space O(c) hai.

Aam galti: pehle cell ka switch bhoolna, ya locked cell ke aage bhi pehli row me ek-ek bharna.

**Agar path ki ek aur baat matter karti hai, to us baat ki har value ke liye alag ginti rakho.**
