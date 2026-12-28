## Samasya

**Naapo ki scores fraud ko sahi transfers se kitna upar rakhte hain, pairs se aur sabse achhi line se.**

```text
Input                                              Output
1                                                  0.750000 0.500000
7
0.6000 0.8000 0.3000 0.5000 0.1000 0.2000 0.0500
0 1 0 1 0 1 0
```

Fraud 4, 3 aur 2 pairs jeette hain, 12 mein se 9, isliye AUC 0.75 hai.

## Samasya samjho

- AUC 0.5 random scores se milta hai, 1 perfect order hai, aur 0.5 se neeche order ulta hai.
- Gap apna sign rakhta hai: sahi transfers se kam fraud pakadna kaamyaabi nahi hai.

> **Note:** Line neeche aate hue caught share ko false share ke saamne plot karo to ROC curve banta hai. AUC uske neeche ka area hai, aur tie se tirchha step banta hai.

## Hal tak pahuncho

### Example 1: do ka tie

Fraud 0.7 aur 0.4 par, sahi 0.7 aur 0.1 par. Pehla fraud 0.5 + 1 kamata hai, doosra 0 + 1: 4 pairs mein 2.5, yaani 0.625. Line 0.7 ka gap 0.5 − 0.5 = 0 hai, line 0.4 ka 1 − 0.5 = 0.5. Best gap 0.5 hai.

**Kyun ye example?** Jo program tie ko tod de use area 0.5 ya 0.75 dikhega.

### Brute force

Har fraud ko har sahi transfer se compare karo. Dono 30,000 hon to 900 million pairs hain, bahut zyada.

### Optimal

Ek score wale transfers sab ek jaise hain, isliye alag score ke hisaab se group karo aur har group mein dono tarah gino. Sahi counts ka running sum batata hai ki group ke neeche kitne hain. Wahan ka har fraud utne points kamata hai, plus apne group ke sahi transfers ka aadha. Sab kuch double karo to sum aakhri division tak whole number rehta hai. Upar se chalne wale running sums har asli line ke dono shares dete hain.

## Code likho

Input padho, `rank_quality` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Rows sort karke har ek ke baad shares padhna. Tie ke andar ye aisi line dikhata hai jo koi kheench nahi sakta.

**Barabar scores saath chalte hain, area mein bhi aur gap mein bhi.**
