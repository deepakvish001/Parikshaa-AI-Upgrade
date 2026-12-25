## Samasya

**Teen results ke chakkar jitni baar chaho palto, aur padhne ke kram me sabse chhoti result table dhoondho.**

```text
Input   Output
4       0011
0110    1001
0011    0100
0001    0010
1000
```

Row 1 me do jeet hain, aur do jeet wali sabse chhoti row `0011` hai. Chakkar 1, 2, 4 se ye milti hai. Phir chakkar 2, 3, 4 row 2 ko `1001` banata hai.

## Samasya samjho

- Chakkar me har player ek game jeetta hai aur ek haarta hai.
- Palatne ke baad har player ki jeeton ki ginti wahi rehti hai.
- Pehle aane wale characters baad walon se zyada matter karte hain.

> **Note:** Table ka upar wala aadha sab tay karta hai, kyunki `(j, i)` hamesha `(i, j)` ka ulta hai.

## Hal tak pahuncho

### Example 1: chaar ka ek chakkar

1 ne 2 ko, 2 ne 3 ko, 3 ne 4 ko aur 4 ne 1 ko haraya. 1 aur 3 ka game dekho. Agar 3 ne 1 ko haraya, to pehle 1, 2, 3 palto; ab 1 ne 3 ko haraya, aur chakkar 1, 3, 4 palta ja sakta hai. 1 aur 3 ka game do baar palta, aur bahar ke chaar games ek baar.

**Kyun ye example?** Isse dikhta hai ki beech ka game lambe chakkar ko triangles me kaise todta hai.

### Brute force

Tricks se milne wali saari tables dekho. 10 players me hi laakhon tables ho sakti hain.

### Optimal

Is tarah har chakkar palta ja sakta hai, aur same win counts wali do tables sirf chakkaron se alag hoti hain. To same counts wali har table mil sakti hai. Ab padhne ke kram me chalo. `(i, j)` par `1` ho to `j` se baad ke players me jeeton par search karo, `j` ke baad ke kisi aise player tak jisne `i` ko haraya. Mil jaaye to chakkar palto; character 0 ban jaata hai. Na mile to is shuruaat wali har table me wo 1 hai.

## Code likho

Input padho, `smallestTable` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:chess-table-turn-three-results-run]]

Time complexity O(n⁴) in the worst case, with a very small constant hai aur extra space O(n²) hai.

Aam galti: sirf ek triangle dhoondhna. Agle `0` ke liye lamba chakkar lag sakta hai.

**Pehle jaano ki kahan tak pahunch sakte ho, phir greedy choice aasaan hai.**
