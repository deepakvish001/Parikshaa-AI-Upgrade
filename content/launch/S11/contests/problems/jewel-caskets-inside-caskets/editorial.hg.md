## Samasya

**Dibbon ko strictly bade dibbon ki trays me aise rakho ki kam se kam bahar bachein.**

```text
Input      Output
6 1        3
12 12 12
8 3 6
9 2 2
1 1 1
5 4 7
2 1 2
```

Doosre sample me bade dibbe ki do trays hain, to dono beech wale dibbe uske andar jaate hain, aur chhota wala unme se ek me. Pehle sample me har dibbe ki ek tray hai.

## Samasya samjho

- Ghumane ka matlab hai ki sirf sorted sides dekhni hain.
- Har dibba zyada se zyada ek tray me jaata hai, aur har tray me ek hi dibba aata hai.
- Har side strictly chhoti hone se dibbon ka gol chakkar ban hi nahi sakta.

> **Note:** Har andar gaya dibba shelf ki ginti theek 1 kam karta hai.

## Hal tak pahuncho

### Example 1: ek choice jise badalna padta hai

Har dibbe me ek tray aur dibbe (1,1,1), (2,2,9), (3,3,3), (4,4,4) lo. Agar (1,1,1) ko (2,2,9) me daala, to (2,2,9) khud kahin nahi jaata. (1,1,1) ko (3,3,3) me aur (3,3,3) ko (4,4,4) me daalo. Shelf par (2,2,9) aur (4,4,4) bachte hain.

**Kyun ye example?** Isse dikhta hai ki holder chunna maayne rakhta hai, isliye seedha greedy kisi aur ke kaam ki tray rok sakta hai.

### Brute force

Har dibbe ke liye har holder try karo. Choices factorial ki tarah badhti hain.

### Optimal

Har dibbe ki sides sort karo. Bipartite graph banao: baayi taraf har dibba mehmaan ki tarah, daayi taraf har dibba holder ki tarah `c` jagahon ke saath. Mehmaan ko har bade holder se jodo. Maximum matching sabse zyada dibbe andar rakhti hai. Edges par size sirf badhta hai, isliye har matching asli me ban sakti hai. Jawab `n` minus matching hai.

## Code likho

Input padho, `casketsOnShelf` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:jewel-caskets-inside-caskets-run]]

Time complexity O(c · n³) hai aur extra space O(n²) hai.

Aam galti: har dibbe ko ek hi jagah dena, ya sabse chhote holder ko greedy se bharna.

**Sabse kam bahari box `n` minus matching hai, aur kai trays bas holder ki kai copies hain.**
