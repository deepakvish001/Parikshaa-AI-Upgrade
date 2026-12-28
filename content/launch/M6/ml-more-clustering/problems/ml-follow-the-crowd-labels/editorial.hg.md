## Samasya

**Busy stalls ki chains se bane markets ko number do, aur baaki har stall ko uske sabse nazdeek busy stall ko do ya kisi ko nahi.**

```text
Input   Output
1       1
5 1 3   0 0 0 -1 -1
0 0
0 1
1 0
5 5
5 6
```

Sirf stall 0 busy hai; uske do neighbours uske saath jaate hain, aur door wala joda crowd banne ke liye chhota hai.

## Samasya samjho

- `reach` shaamil hai, aur stall khud ko bhi ginta hai.
- Number sabse chhote busy index se chalte hain, sabhi ke sabse chhote index se nahi.
- Shaant stall ek hi market ka hota hai aur do ko kabhi nahi jodta.

> **Note:** Kitne markets hain, ye kabhi batana nahi padta. Aakaar bhi azaad hai: tedhi gali ek hi market hai, jise sabse nazdeek centre dhoondhne wala tareeka tukdon mein kaat deta.

## Hal tak pahuncho

### Example 1: ek line par paanch stalls

Jagah 0, 1, 2, 3, 9, reach 1 aur crowd 3. Stall 1 ko 0, 1, 2 dikhte hain aur stall 2 ko 1, 2, 3: dono busy aur paas hain, isliye market 0. Jagah 0 aur 3 shaant hain aur unke saath jaate hain. Jagah 9 akeli hai. Labels: 0 0 0 0 -1.

**Kyun ye example?** Teeno tarah ke stalls ek ek baar aate hain.

### Brute force

Har round mein saare pairs dobara dekho aur numbers ghatate raho jab tak kuch na badle. 8,000 stalls ki gali par number hazaaron rounds chalta hai.

### Optimal

Squared distances ek baar blocks mein compare karo aur har pair ke liye ek true ya false rakho. Rows ki ginti batati hai kaun busy hai. Bina number wale har busy stall se waves bhejo: current wave ki rows milao, bina number wale busy stalls rakho, dohrao. Har row ek hi baar kaam aati hai. Shaant stalls ant mein chunte hain.

## Code likho

Input padho, `market_labels` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2) simple steps, all inside NumPy hai aur extra space O(n^2) bits of truth, one byte each hai.

Aam galti: Shaant stalls ko wave mein aane dena. Do markets ke beech ka ek stall unhe chipka dega.

**Busy stalls market banate hain; shaant stalls sirf uske kinaare khade hote hain.**
