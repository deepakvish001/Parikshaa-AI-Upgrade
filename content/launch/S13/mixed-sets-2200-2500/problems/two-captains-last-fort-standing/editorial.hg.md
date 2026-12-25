## Samasya

**Aakhri kile ka store batao, jab A bade ke liye aur B chhote ke liye khelta hai.**

```text
Input   Output
5 3     7
4 1
9 1
2 1
7 1
5 1
A 1
B 2
A 1
```

Kile 4, 9, 2, 7, 5 hain. Aakhri turn se padhne par results ki lists 9 9 7 7, phir 9 7 7, phir 7 7, phir 7 hain.

## Samasya samjho

- Sirf sabse left ya sabse right wala kila chhoda ja sakta hai.
- Kiska turn hai, ye sirf bache hue kilon ki ginti par depend karta hai.
- Dono captain saare orders shuru se jaante hain.

> **Note:** Input ke numbers blocks ki lengths hain. Kile billions me ho sakte hain, isliye unhe poora nahi likh sakte.

## Hal tak pahuncho

### Example 1: aakhri turn sabse keemti hai

Kile 1, 5, 9 lo. A pehle aur B aakhir me khele, to B bache hue do kilon me se chunta hai. A (1, 5) ya (5, 9) chhod sakta hai, aur B 1 ya 5 leta hai, to result 5 hai. B pehle aur A aakhir me ho, to A ko 5 ya 9 milta hai, aur B use 5 banata hai.

**Kyun ye example?** Aakhri turn se padhne par padosiyon ka max ya min milta hai, phir un results ka. Poora khel yahi hai.

### Brute force

Har segment solve karo. `F` kilon ke karib `F²/2` segments hain, aur `F` 30 billion tak ho sakta hai.

### Optimal

Ek value `x` fix karo aur kam se kam `x` boriyon wale kilon ke liye 1 likho. Turns ulte padho. A ka turn har do padosiyon ki jagah unka maximum rakhta hai: ones ke groups ek badhte hain aur zeros ke groups ek ghatte hain. B ka turn ulta karta hai. Isliye `s` size ka zeros wala group tab gayab hota hai jab A `s` turns aage ho. Tab uske do padosi jud jaate hain, aur naye group ka size teeno ka jod hai, usi shift ke saath naapa hua. Heaps gayab hone wale groups dete hain. Ant me dekho ki pehli jagah kis group me hai. Binary search sabse bada sahi `x` deta hai.

## Code likho

Input padho, `lastStore` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:two-captains-last-fort-standin-run]]

Time complexity O((m + k) log m · log m) hai aur extra space O(m + k) hai.

Aam galti: turns ko pehle se aakhri tak padhna. Sabse chhote segments aakhri turns ke hain.

**Jab turn sirf length par depend kare, to ek length ke saare segments ek saath solve karo.**
