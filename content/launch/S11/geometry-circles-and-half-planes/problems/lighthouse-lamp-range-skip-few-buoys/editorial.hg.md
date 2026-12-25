## Samasya

**Zyada se zyada k buoys chhod kar baaki sabko sabse chhote circle se cover karo.**

```text
Input   Output
4 1     2.000000000
0 0
4 0
2 1
100 0
```

Door wala buoy badi range maangta hai. Use chhodte hi baaki teen ke circle ka radius 2 hai.

## Samasya samjho

- Lamp kahin bhi ho sakta hai, sirf buoy par nahi.
- Theek r doori wala buoy roshan hai.
- Buoys chhodne se range kabhi badhti nahi, isliye theek k chhodna utna hi achha hai jitna zyada se zyada k.

> **Note:** k bahut chhota hai, zyada se zyada 3. Yahi clue hai.

## Hal tak pahuncho

### Example 1: ek jagah par do door wale buoys

Buoys (0,0), (2,0), (1,1) aur (100,100) par do buoys lo, k = 2. Pehla circle (100,100) aur ek paas wale buoy par tika hai. (100,100) ki ek copy hatane se kuch nahi badalta, par tab doosri copy rim par hoti hai aur wo bhi hat jaati hai. Teen paas wale buoys ke circle ka radius 1 hai.

**Kyun ye example?** Isse dikhta hai ki sabse madadgaar buoy hatane wala greedy kyun fail hota hai: pehla hatana akele kuch nahi deta.

### Brute force

k buoys ka har set try karo aur baaki ka circle nikaalo. 30000 buoys aur k = 3 par lagbhag 4 hazaar billion sets hain.

### Optimal

Randomised method se sabse chhota circle banao. Wo zyada se zyada teen rim buoys par tika hai. Agar chhode gaye buoys me ye teeno nahi hain, to us chunav ke circle ko teeno cover karne padenge, to wo isse chhota nahi ho sakta. Isliye behtar jawab teen me se ek ko chhodta hai. Har ek try karo aur k − 1 ke saath dohraao. Zyada se zyada 1 + 3 + 9 + 27 = 40 circles bante hain, har ek expected linear time me.

## Code likho

Input padho, `smallestRange` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:lighthouse-lamp-range-skip-few-run]]

Time complexity O(3^k · n) expected hai aur extra space O(k · n) hai.

Aam galti: chhodne wala buoy greedy tareeke se chunna, ya kisi centre se sabse door wale buoys hatana.

**Jab kuch items ignore kar sakte ho, to sirf unhi par branch karo jo jawab ko pakde hue hain.**
