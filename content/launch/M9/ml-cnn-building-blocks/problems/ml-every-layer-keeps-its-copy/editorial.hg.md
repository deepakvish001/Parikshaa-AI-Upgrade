## Samasya

**Aisa block chalao jisme har layer pehle ke saare channels padhti hai, phir poore output ka gradient input aur har kernel tak wapas lao.**

```text
Input     Output
1         1 -2
1 1 2 2   2 0
1 1 1 1   7 0
1 -2      10 1
2         4
1         1
3         2
1 1
1 1
1 2
```

x ka pehla number loss tak chaar raaston se pahunchta hai, jo 1, 1, 2 aur 6 laate hain, kul 10.

## Samasya samjho

- Output poori deewar hai, isliye `g` mein x aur har layer ka hissa hai, sirf aakhri ka nahi.
- 0 par kaatna padhne wale ka kaam hai. Deewar negative numbers rakhti hai.
- Kernel l mein pehle lage har channel ke liye ek weight table hai, isliye baad ke kernels gehre hote hain.

> **Note:** x se ant tak ke raaste har layer ke saath dugne hote hain. 24 layers par 16 million se zyada hain, isliye raaston par ek ek karke kabhi nahi chalte.

## Hal tak pahuncho

### Example 1: ek number wali do layers ki deewar

x = 3, K1 = (1), K2 = (2, −1), g = (0, 0, 1). Deewar 3, 3, 3 hai. Layer 2 x ko 2 aur layer 1 ko −1 bhejti hai. Layer 1 ke paas 0 − 1 = −1 hai aur wo x ko −1 · 1 bhejti hai. Kul x ko 2 − 1 = 1 milta hai.

**Kyun ye example?** Dono raaston ke sign alag hain, isliye ek kho jaaye to saaf galat 2 ya −1 aata hai.

### Brute force

Forward run ka har product likho, phir list ulti chalo. Ye sahi hai par har product ko akela sambhalta hai, aur wo millions mein hain.

### Optimal

Forward mein har naya result deewar se jodo. Backward mein g ki copy se ek table shuru karo aur layers aakhri se pehli tak lo. Tab layer l ki rows poori hoti hain, kyunki uske saare padhne wale baad mein aate hain. Unhe `conv_back` se guzaro, jahan deewar 0 ya kam thi wahan kuch mat rakho, aur baaki ko pehle ke saare channels ki rows mein jodo. Pehli C rows x ka jawab hain.

## Code likho

Input padho, `dense_block` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(L^2 G^2 H W k^2) hai, har layer par ek forward aur ek backward call ke saath, aur extra space O(deewar aur kernels ka size) hai.

Aam galti: Jodne ki jagah upar likh dena. Teen padhne wale channel ko teeno hisse aur g ka apna hissa chahiye.

**Ek output, kai padhne wale: kuch bhi aage bhejne se pehle unke saare gradients jodo.**
