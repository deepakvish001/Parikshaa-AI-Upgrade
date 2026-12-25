## Samasya

**Saare end bins ke codes jodo, jahan code bin 1 se end bin tak padhe gaye digits hain.**

```text
Input       Output
5           1026
4 9 0 5 1
2 3
4 5
0 0
0 0
0 0
```

End bins tak ke paths 495, 491 aur 040 banate hain. Unka sum 1026 hai.

## Samasya samjho

- `left[i]` aur `right[i]` batate hain ki bin `i` ke neeche kaunse bins hain.
- Code wahin khatam hota hai jahan dono values `0` hon.
- Jawab modulo `1000000007` liya jaata hai, kyunki codes me hazaaron digits ho sakte hain.

> **Note:** Neeche wale bins ke number chhote ho sakte hain, isliye 1 se n tak seedha loop nahi chalega. Bin 1 se shuru karke links follow karo.

## Hal tak pahuncho

### Example 1: ek chhota fork

Bin 1 par digit 2 lo, left bin par 3 aur right bin par 8. Bin 1 par number 2 hai. Left jaane par 2 × 10 + 3 = 23 banta hai. Right jaane par 2 × 10 + 8 = 28. Dono end bins hain, to jawab 51 hai.

**Kyun ye example?** Digit 2 dono codes ka hissa hai, par use ek hi baar padha jaata hai. Yahi bachat hume chahiye.

### Brute force

Har end bin se bin 1 tak upar chalo aur uska code likho. Lambi line ke neeche bahut end bins hon to wahi digits baar baar padhe jaate hain, karib n² steps.

### Optimal

Aas paas ke paths ka upar wala hissa same hota hai, isliye number ko neeche saath le jao. Neeche wale bin ke liye naya number purane ka 10 guna plus uska digit hai. Har step ke baad remainder lo. Ek stack me bins aur unke upar ka number rakho. Jis bin ke neeche kuch nahi, uska number total me jodo. Har bin ek hi baar aata hai. Apna stack tab bhi safe hai jab tree ek lambi line ho.

## Code likho

Input padho, `codeTotal` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:classic-post-office-bin-codes-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: us bin par number jodna jiske paas sirf ek child hai. Wo bin path ke beech me hai, ant me nahi.

**Path ki baat neeche le jao, aur sirf leaves par ikattha karo.**
