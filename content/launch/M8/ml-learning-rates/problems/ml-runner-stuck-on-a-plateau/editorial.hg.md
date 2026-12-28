## Samasya

**Jab validation loss `patience` se zyada checks tak atka rahe to learning rate kaato, phir dobara ginne se pehle rest karo.**

```text
Input                                              Output
1                                                  0.800000000000 0.800000000000 0.800000000000 0.400000000000 0.400000000000 0.400000000000 0.200000000000
7 0.8000 0.50 1 0.1000 1 0.100000                  2 4 7
1.0000 0.7000 0.6800 0.6600 0.9000 0.9000 0.9000
```

Best 0.7 hai, isliye asli sudhaar 0.63 se neeche hona chahiye. Do checks chook gaye, jo patience 1 se zyada hai, aur check 4 par rate 0.4 ho gaya.

## Samasya samjho

- Teeno steps ka kram zaroori hai: sudhaar, rest, cut.
- `smallest` par cut bhi rest shuru karta hai, par wo list mein nahi aata.
- Loss sirf thoda kam ho to `best` nahi hilta.

> **Note:** Rest isliye hai ki chhote rate ka asar dikhne mein kuch checks lagte hain. Iske bina ek hi plateau par cut par cut lag sakta hai.

## Hal tak pahuncho

### Example 1: paanch laps

Rate 1, factor 0.5, patience 1, gain 0, rest 0. Losses 4, 3, 3, 3, 2. Check 3 par `wait` 1 hua. Check 4 par 2 hua, jo 1 se zyada hai: rate 0.5. Check 5 sudhaar hai, aur rate 0.5 hi raha.

**Kyun ye example?** Dikhta hai ki patience 1 ek flat check maaf karti hai aur doosre par kaam karti hai.

### Brute force

Yaad rakho ki intezaar kis check se shuru hua aur rest kis check par khatam hoga, aur ghatao. Ye utna hi tez hai, aur doosri raay ke liye achha.

### Optimal

Rate, `best`, `wait` aur `resting` ko ek hi pass mein saath lekar chalo. Har check par teeno steps kram se lagao. Ye ek chain hai, har check ko pichhle ki chhodi hui state chahiye, isliye seedha loop hi sahi hai.

## Code likho

Input padho, `easier_pace` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: Har kam loss ko `best` bana dena. Tab har check par 4 percent ki lagataar giravat kabhi 10 percent ka gain paar nahi karti, aur model seekh raha hota hai tab bhi rate kat jaata hai.

**Pichhle asli sudhaar se tulna karo, kal se nahi.**
