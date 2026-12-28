## Samasya

**`k` tak ke har board size ke liye sabse kam weighted squared loss nikalo, jab price sirf neeche round ho sakte hain.**

```text
Input         Output
2             949 29 9
4 3           0 0 0 0
30 10 12 33
1 2 5 1
2 4
7 7
3 4
```

Ek hi price ho to board par 10 hi hoga, kyunki 10 rupaye sabse chhota label hai. Doosra price 30 par jaata hai, kyunki 30 aur 33 sabse zyada khote hain. Teesra 12 rupaye wali cheez ke paanch khareedaaron ka loss bachata hai.

## Samasya samjho

- Har cheez us sabse bade board price par jaati hai jo uske label se upar nahi hai.
- `sold` loss ko guna karta hai.
- Zyada prices se nuksaan nahi hota, isliye numbers badhte nahi.

> **Note:** Sabse paas ke price par round karte to group apna average leta. Maalkin ka niyam sabse achhe price ko group ke sabse chhote label par le aata hai.

## Hal tak pahuncho

### Example 1: teen labels

Labels 2, 3, 7, har ek ek baar bika. Ek price: 0 + 1 + 25 = 26. Do prices: 3 se pehle cut par 0 + 16 = 16, 7 se pehle cut par 1 + 0 = 1. Sabse kam 1 hai. Teen prices: 0.

**Kyun ye example?** Isse dikhta hai ki cut wahan hota hai jahan agla run shuru ho, aur har cut aazmana padta hai.

### Brute force

Labels ke har set ko board maan kar dekho. 2000 labels par 2^1999 sets hain.

### Optimal

Sort karo. Sabse achhe board mein ek price baantne wali cheezein padosi hoti hain, aur unka price sabse chhota label hota hai. $S_0, S_1, S_2$ ek run par $w$, $wp$ aur $wp^2$ ke sums hon aur $q$ sabse chhota label, to loss $S_2 - 2 q S_1 + q^2 S_0$ hai. Baayein se daayein har ant par jao. Ek ant ke liye teen array farq wahan khatam hone wale har run ka loss de dete hain. Ek chhoti table rakho jisme prices ki har ginti ki ek row aur har ant ka ek column ho. Har row mein upar wali row mein run losses jodo aur minimum lo: NumPy ye saari rows ke liye ek saath karta hai.

## Code likho

Input padho, `board_losses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k n^2) hai aur extra space O(k n) hai.

Aam galti: Do prices ka sabse achha board rakh kar sirf teesra price jodna. Purane prices ko bhi hatna pad sakta hai.

**Sort karo, har run ka loss ek baar nikalo, aur table ki har row ko upar wali row se banao.**
