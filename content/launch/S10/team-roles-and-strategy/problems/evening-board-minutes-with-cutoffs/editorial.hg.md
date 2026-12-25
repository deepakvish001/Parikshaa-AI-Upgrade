## Samasya

**Lots ka order banao taaki sab cut-off nibhayein aur finishing minutes ka total sabse chhota ho.**

```text
Input        Output
4            23
3 2 1 4
3 10 11 12
```

Lot 1 ko theek minute 3 chahiye, to wo pehla hai; uske baad chhote lots pehle jaate hain.

## Samasya samjho

- Total me har lot ka end ginta hai.
- Saare lots weigh karne hain.
- Cut-off kisi lambe lot ko pehle aane par majboor kar sakta hai.

> **Note:** Order jo bhi ho, aakhri lot saare minutes ke total par hi khatam hota hai.

## Hal tak pahuncho

### Example 1: ek lot aage aane par majboor

4, 1 aur 2 minute ke lots lo jinke cut-off 4, 9 aur 9 hain. Aakhri lot 7 par khatam hota hai, to aakhri sirf 1 ya 2 minute wala ho sakta hai; 2 lo. Minute 5 par sirf 1 minute wala aa sakta hai. Minute 4 par lamba lot. Total 4 + 5 + 7 = 16.

**Kyun ye example?** Shortest first 1, 2, 4 hota aur lamba lot minute 4 chook jaata.

### Brute force

Lots ke sets par DP ko 2^n states chahiye, bahut zyada.

### Optimal

Order peeche se bharo. Clock saare minutes ke total se shuru hoti hai. Jo lot abhi khatam ho, uska cut-off kam se kam itna late ho. Unme sabse lamba chuno: use yahan rakhne ki jagah koi chhota rakhne se pehle wale ends bade hi hote hain. Use hatao, clock peeche karo aur dohrao. Cut-off ko late se early sort karo aur naye allowed lots max-heap me daalo. Heap khaali ho to koi order nahi.

## Code likho

Input padho, `leastBoard` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:evening-board-minutes-with-cut-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: aage se shortest lot lete jaana aur cut-off paas aane par theek karna. Aage wali choice ye nahi dekhti ki baad me kitne lots fit hone hain.

**Line ka aakhir pata ho to use aakhir se bharo.**
