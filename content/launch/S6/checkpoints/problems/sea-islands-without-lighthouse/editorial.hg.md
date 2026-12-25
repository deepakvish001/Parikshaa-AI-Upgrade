## Samasya

**Bina lighthouse wale islands gino aur sabse bade ka size batao.**

```text
Input   Output
3 4     2 2
##.L
...#
#..#
```

Chart me teen islands hain. Upar left wale me 2 squares, neeche left wale me 1 square, aur right wale par L hai. To 2 islands dark hain aur sabse bada 2 squares ka hai.

## Samasya samjho

- `#` aur `L` dono zameen hain.
- Sirf chaar side neighbours squares ko jodte hain.
- Kahin bhi ek `L` ho to poora island lit hai.

> **Note:** 90000 tak squares hain, isliye gehri recursion se stack ya queue better hai.

## Hal tak pahuncho

### Example 1: lamp wala ek chhota chart

Ek row `##.#L.#` lo. Pehle island me 2 squares hain aur L nahi, to dark. Doosra `#L` hai, to lit. Teesre me 1 square hai aur dark hai. Jawab 2 aur 2.

**Kyun ye example?** Lighthouse island ke doosre square par hai, to sirf pehla square check karna fail hoga.

### Brute force

Har zameen square ko number do aur chhota number neighbours me copy karte raho jab tak kuch na badle. Ghumavdar island me hazaaron sweeps lagte hain.

### Optimal

Saare squares par chalo. Har unvisited zameen square se search chalao: push karo, pop karo, unvisited zameen neighbours push karo. Squares gino aur koi L yaad rakho. Search khatam hone par bina L wala group 1 jodta hai aur sabse bada size badha sakta hai.

## Code likho

Input padho, `darkIslands` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:sea-islands-without-lighthouse-run]]

Time complexity O(R·C) hai aur extra space O(R·C) hai.

Aam galti: L milte hi search rok dena. Tab us island ka bacha hissa naya dark island lagta hai.

**Pehle poora group khatam karo, phir use parkho.**
