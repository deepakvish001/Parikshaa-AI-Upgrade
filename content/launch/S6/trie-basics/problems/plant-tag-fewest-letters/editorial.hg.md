## Samasya

**Har paudhe ke sabse chhote aise tag ki length batao jis se koi doosra naam shuru na ho.**

```text
Input      Output
5          4 4 2 3 4
neem
neelgiri
nimbu
ban
banyan
```

`neem` aur `neelgiri` teen letters tak same hain, to dono ko 4 chahiye. `nimbu` ko 2, kyunki `ni` sirf uska hai.

## Samasya samjho

- Tag hamesha naam ki shuruaat hota hai.
- Saare naam alag hain.
- Jo naam kisi doosre ki shuruaat hai uska koi saaf tag nahi, to poori length print hoti hai.

> **Note:** Tag tabhi saaf hai jab uske node se sirf ek naam guzarta ho.

## Hal tak pahuncho

### Example 1: do milte julte naam aur ek alag

`chir`, `chikoo` aur `bel` lo. Node `b` se 1 naam guzarta hai, to `bel` ko 1 letter chahiye. Node `c`, `ch` aur `chi` se 2-2 naam guzarte hain. Chauthe letter par dono alag hote hain, to `chir` ko 4 aur `chikoo` ko bhi 4.

**Kyun ye example?** Do milte julte naamon ke teen letters saajhe hain, isliye ginti chauthe par hi girti hai.

### Brute force

Har naam ke liye har tag length try karo aur baaki saare naamon se milao. 20000 naamon par ye karodon checks hain.

### Optimal

Saare naam trie me daalo aur raaste ke har node par 1 jodo. Phir har naam par dobara chalo. Pehle aise node par ruko jiski ginti 1 ho; uski depth jawab hai. Agar walk pehle khatam ho jaaye to jawab naam ki length hai.

## Code likho

Input padho, `tagLengths` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:plant-tag-fewest-letters-run]]

Time complexity O(total letters) hai aur extra space O(total letters) hai.

Aam galti: us naam ko bhool jaana jo doosre ki shuruaat hai, aur uski length se 1 zyada print karna.

**Trie me jahan word akela ho jaata hai, wahi uska sabse chhota tag hai.**
