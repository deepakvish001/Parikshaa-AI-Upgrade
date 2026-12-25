## Samasya

**Har actor ko slot do taaki apne kharche aur w guna slot ke fark ka total sabse kam ho.**

```text
Input   Output
2 3 1   2
9 5 0
0 5 9
1 2 1
```

Har actor ka ek free slot hai, par unme 2 ka fark hai. w = 1 par fark ka kharcha 2 hai, jo use mitane ke kisi bhi tareeke se sasta hai.

## Samasya samjho

- Slot ka apna kharcha kuch bhi ho sakta hai, koi kram nahi.
- Pair beech ke har slot ka paisa deta hai.
- Bina pair wala actor sabse sasta slot leta hai.

> **Note:** Ek-ek actor ko khiskana phas sakta hai.

## Hal tak pahuncho

### Example 1: ek group jise saath khisakna padta hai

Teen dost slot 1 me 0 aur slot 2 me 4 dete hain, aur unme har do w = 5 se jude hain. Chautha actor slot 1 me 100 aur slot 2 me 0 deta hai, aur har dost se w = 5 se juda hai. Sab apne sabse saste slot me hon to total 15 hai. Ek dost akela khiske to 24 ho jaata hai. Teeno saath khiskein to 12, jo sabse achha hai.

**Kyun ye example?** Har akela move bura lagta hai, par poore group ko khiskana behtar hai.

### Brute force

Saare K^n assignments try karo. 10 slots aur 80 actors par ye namumkin hai.

### Optimal

Actor i ke liye source, x1, ..., x(K-1), sink ka path banao jiski K edges par K slots ke kharche hon. Edge t kaatna matlab slot t. Path ke paas wale nodes ke beech ulti taraf bahut badi edge lagao, taaki source side hamesha chain ka shuruaati hissa ho aur har chain ek hi baar kate. Pair ke liye same positions ke beech dono taraf w jodo. Slots a aur b hon to inme se theek |a - b| edges kat-ti hain. To cut ki value total kharcha hai, aur minimum cut jawab hai.

## Code likho

Input padho, `cheapestSchedule` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:rehearsal-call-slots-with-gap-run]]

Time complexity O(max flow on n · K nodes) hai aur extra space O(K · (n + m)) hai.

Aam galti: pairs ko sirf ek taraf jodna, tab doosre actor ke baad wala fark free ho jaata hai.

**Kram wale choices chain ban jaate hain; har step ke fark ka kharcha chains ke beech ki edges.**
