## Samasya

**Har station par ek offer chuno ki padosi colour aur maker dono me alag hon, aur total cost sabse kam ho.**

```text
Input   Output
3       9
2
1 1 2
2 2 5
3
1 3 1
3 2 4
3 3 6
3
1 2 1
2 3 7
1 1 3
```

Doosre station par total 6, 6 ya 8 ho sakta hai. Aakhri station ka cost 3 wala offer total 6 ke saath judkar 9 banta hai.

## Samasya samjho

- Har station ko uske offers me se theek ek milta hai.
- Padosiyon ki dono baatein alag honi chahiye, sirf ek nahi.
- Agar kisi station ka koi offer aage nahi jud sakta, to jawab `-1` hai.

> **Note:** DP ki row me hazaron entries ho sakti hain, par lagbhag sabhi kabhi best choice nahi ban sakti.

## Hal tak pahuncho

### Example 1: ek backup kyun kaafi nahi

Row me colour 1 maker 2 ka total 1, colour 2 maker 3 ka 2, aur colour 2 maker 4 ka 3 hai. Best (1, 2) hai. Naya offer colour 1 aur maker 3 use nahi le sakta. Doosre colours me (2, 3) maker par takrata hai, to total 3 wala (2, 4) jawab hai.

**Kyun ye example?** Doosre backup ka maker pehle se alag hona chahiye, warna dono ek saath takrate hain.

### Brute force

Har offer ke liye pichhle station ke saare offers dekho. 20000 offers wale do stations par ye 400 million jodiyan hain.

### Optimal

Maano row ki sabse sasti entry ka colour x aur maker y hai. Jis offer (c, m) me c ≠ x aur m ≠ y ho, wo use leta hai. Agar c = x hai, to use colour ≠ x chahiye: aisi do sabse sasti entries alag makers ke saath rakho, unme se ek ka maker ≠ m hoga. Agar m = y aur c ≠ x, to colour aur maker badal kar yahi baat. To paanch entries har offer ke liye kaafi hain, aur har row linear time me hoti hai.

## Code likho

Input padho, `cheapestLine` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:ropeway-cabins-neighbours-diff-run]]

Time complexity O(total offers) hai aur extra space O(total offers) hai.

Aam galti: row ki sirf do ya teen sabse sasti entries rakhna. Un sab ka colour ek hi ho sakta hai.

**"Alag hona chahiye" wale DP me alag keys wali best entries rakho.**
