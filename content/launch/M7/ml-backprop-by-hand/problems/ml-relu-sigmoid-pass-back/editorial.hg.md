## Samasya

**ReLU ya sigmoid units ke outputs ke gradient ko unke scores ke gradient mein badlo.**

```text
Input             Output
2                 4.000000 0.000000 0.000000
relu 2 3          0.000000 -8.000000 9.000000
1.50 -2.00 0.00   2.000000
-0.50 3.00 0.20
4.00 5.00 6.00
7.00 -8.00 9.00
sigmoid 1 1
0.00
8.00
```

-2, 0 aur -0.5 par ReLU sapaat hai, isliye wo cells 0 dete hain. Baaki ka slope 1 hai aur wo 4, -8 aur 9 ko waisa hi aage dete hain.

## Samasya samjho

- Slope mod se pehle ke scores tay karte hain, incoming gradient kabhi nahi.
- Khule ReLU se negative gradient bhi baaki sab ki tarah guzarta hai.
- Har cell akela hai; rows aur columns aapas mein nahi milte.

> **Note:** Sigmoid ka slope kabhi 0.25 se upar nahi jaata, isliye har sigmoid layer gradient ko kam se kam chaar guna chhota karti hai. Deep networks mein ReLU lene ki ek wajah yahi hai.

## Hal tak pahuncho

### Example 1: do cells

Score 2 lo aur incoming gradient -10. ReLU -10 deta hai. 2 ka sigmoid 0.8808 hai, slope 0.8808 guna 0.1192 = 0.105 hai, aur wo -1.05 lautata hai. Score -2 par ReLU 0 deta hai, aur sigmoid phir se -1.05.

**Kyun ye example?** Wahi score ek mod ke liye poora khula hai aur doosre ke liye lagbhag band.

### Brute force

Har cell par jao aur seedhe numbers se slope nikaalo. Jawab sahi hai, par bade batch par Python mein dheema hai.

### Optimal

Score array se saare slopes ek saath nikaalo. ReLU ke liye ye 0 se upar wale scores ka mask hai. Sigmoid ke liye $e^{-|z|}$ lo, jo hamesha 0 se 1 ke beech hai, usse dono sign ke liye $s$ banao, aur $s(1-s)$ lo. Phir incoming gradient se guna karo.

## Code likho

Input padho, `pass_back` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n · m) hai aur extra space O(n · m) hai.

Aam galti: Slope ko $e^{-z}$ bata ek square likhna. -1000 par dono hisse infinity hain aur jawab `nan` aata hai, jo phir poore network mein phail jaata hai.

**Jo gradient lautta hai wo aaye hue gradient guna us jagah ka slope hai jahan score khada tha.**
