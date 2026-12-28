## Samasya

**Rounds chalao, har baar chhoote hue loans ko bhaari karo, aur rules ko apni voice ke saath vote karne do.**

```text
Input        Output
1            0.549306144 0.804718956
4 2          0.400000000 1.200000000 2.000000000 0.400000000
1 1 -1 -1    1 1 1 -1
1 -1 -1 -1
1 1 1 -1
```

Rule 1 sirf loan 2 par galat hai, isliye error 0.25 aur voice log 3 ka aadha hai. Rule 2 loan 3 par galat hai, jiska weight tab 1/6 hai, isliye uski voice log 5 ka aadha hai.

## Samasya samjho

- Error weights ka sum hai, loans ki ginti nahi.
- Negative voice chalti hai: jo rule zyada galat ho, wo ulta karke kaam aata hai.
- Weights `n` se multiply hokar print hote hain, isliye 1 ka matlab average loan hai.

> **Note:** Har update ke baad, jin loans par rule galat tha, unke paas kul weight ka theek aadha hota hai (agar error ko limit na kiya ho). Apna code jaanchne ka ye achha tareeka hai.

## Hal tak pahuncho

### Example 1: paanch loans

Paanch loans ka weight 0.2 hai. Rule ek par galat hai: error 0.2, voice log 4 ka aadha, yaani 0.693. Chhoota loan 0.2 guna 2 = 0.4 ban jaata hai, baaki 0.2 / 2 = 0.1. Sum 0.8 hai, isliye ant mein 0.5 aur 0.125 milte hain.

**Kyun ye example?** Numbers aasaan hain, aur chhoote loan ke paas aadha weight aata hai, jaisa note kehta hai.

### Brute force

Har round mein har loan par simple loop chalao. Kaam dono tareeke mein `n` guna `T` hi hai, par yahan har step dheeme Python mein chalta hai.

### Optimal

Jawabon ko ek baar sach se multiply karo: table mein sahi ke liye +1 aur galat ke liye -1 aa jaata hai. Har round mein jahan -1 hai wahan ke weights jodo, error ko limit karo, log lo, weights ko ek exponential se multiply karo aur sum se divide karo. Voices rakhte jao. Ant mein voices guna jawabon ki table saare scores ek saath deti hai.

## Code likho

Input padho, `loud_rounds` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n T) hai aur extra space O(n T) hai.

Aam galti: Har rule ko galat loans ke seedhe share se parakhna. Tab bhaari loans se kuch nahi badalta, aur do baar aaya rule do baar wahi voice paata hai, jabki doosri voice zero honi chahiye.

**Galtiyon ko tolo, voice tay karo, update karo, sum se divide karo, phir se karo.**
