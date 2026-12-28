## Samasya

**Har shaam har bachche ka meter kya dikhata hai wo nikalo, jab meter 0 se `cap` ke bahar nahi jaata.**

```text
Input    Output
1        0.0 10.0
4 2 10   3.0 8.0
5 9      7.0 9.0
-8 4     10.0 6.0
3 -2
4 1
6 -3
```

Bachcha 0 pehle din -3 par girta hai, jo 0 dikhta hai. Agla din 0 se shuru hota hai, -3 se nahi, isliye meter 3 dikhata hai.

## Samasya samjho

- Din ek doosre par tike hain: aaj kal ke meter se shuru hota hai.
- Bachche ek doosre par tike nahi hain.
- Jo points kat gaye wo wapas nahi aate.

> **Note:** Recurrent networks aur simulations bhi aise hi step by step state ke saath chalte hain.

## Hal tak pahuncho

### Example 1: bhara hua meter

Cap 10, start 9, changes +5 aur -4. Shaam 1: 14 kat kar 10. Shaam 2: 10 - 4 = 6. Pehle jodne par 9 + 5 - 4 = 10 milta hai, jo un 4 points se galat hai jo kat gaye the.

**Kyun ye example?** Ek hi cut kaafi hai ki aage ke saare dinon mein dono tareeke alag ho jaayein.

### Brute force

Ek baar mein ek bachcha, ek baar mein ek din. Ye sahi hai, par 20000 bachchon par har ek ke liye dheema Python step chalta hai.

### Optimal

Har axis ke liye poochho: kya step ko pichhla step chahiye? Dinon ke liye haan, isliye loop wahan. Bachchon ke liye nahi, isliye ek array step poori row karta hai: changes jodo, phir dono taraf kaato. Row rakho aur usi se aage badho.

## Code likho

Input padho, `energy_table` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(T * n) hai aur extra space O(T * n) hai.

Aam galti: Pehle running sum, baad mein kaatna. Running sum un points ko yaad rakhta hai jo meter kho chuka hai.

**Jis axis ki yaaddasht hai us par loop lagao, baaki ko vectorise karo.**
