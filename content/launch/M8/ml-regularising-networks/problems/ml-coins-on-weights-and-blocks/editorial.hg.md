## Samasya

**Residual blocks ki line chalao, training mein kuch taar kaat kar aur kuch blocks chhod kar, aur test mein sab kuch chalu rakh kar.**

```text
Input             Output
1                 3.66666667 0.00000000
2 2 2             2.00000000 10.00000000
train 0.50 0.50
1 0
0 2
1 0
0 1
0 0
0.1 0.9
0.2 0.7
0.7 0.2
1 1
0 1
1 0
0.6 0.4
0.2 0.9
0.9 0.3
```

Row 1 block 1 se judne wale 2 ka 1/0.75 leti hai aur block 2 chhod deti hai, isliye 3.666667 aur 0 par khatam hoti hai.

## Samasya samjho

- Sikke diye hue hain, isliye jawab tay hai.
- Chhoota hua block kuch nahi jodta. Row khud kabhi nahi khoti.
- Baad ke blocks zyada baar chhoot-te hain: chance barabar kadmon mein `last_keep` tak girta hai.

> **Note:** Shuru ke blocks wo features banate hain jo baaki sabko chahiye, isliye wo zyada tar chalu rehte hain.

## Hal tak pahuncho

### Example 1: teen blocks

`last_keep` 0.4 aur 3 blocks ho to chances 0.8, 0.6 aur 0.4 hain. Row mein 5 hai aur har block 2 jodta. Draws 0.7, 0.9 aur 0.3 hain. Block 1 chalta hai: 5 + 2/0.8 = 7.5. Block 2 chhoot jaata hai. Block 3 chalta hai: 7.5 + 2/0.4 = 12.5.

**Kyun ye example?** Isse dikhta hai ki jo block kam chalta hai wo chalne par zyada jodta hai, isliye average sahi rehta hai.

### Brute force

Har row ko akele le jao aur har taar par sum karo. Python mein L · n · d² steps lagte hain, chhote batch par bhi millions.

### Optimal

Loop sirf blocks par rakho. Matrix ko ek baar patla karo, `wire_keep` se divide karo, aur poora batch ek product se nikaalo. Phir judne wale hisse ko aise column se multiply karo jisme har row ke liye 0 ya `1 / p` hai, aur rows mein jod do.

## Code likho

Input padho, `run_blocks` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L · n · d^2) hai aur extra space O(n · d + d^2) hai.

Aam galti: Poore result ko sikke se multiply karna. Tab chhoota hua block row ko zero bana deta hai, aur baad ke saare blocks khaali cheez par kaam karte hain.

**Block jo jodta hai use giraao, uske paas se jaane wali sadak ko kabhi nahi.**
