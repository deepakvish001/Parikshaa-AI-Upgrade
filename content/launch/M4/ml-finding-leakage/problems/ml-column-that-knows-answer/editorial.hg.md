## Samasya

**Har column akele late gharon ko kitna sahi batata hai, aur kaunse columns shak se zyada achhe hain?**

```text
Input       Output
1           0.600000
5 2 50      0.600000 1.000000
30 50       1
10 0
20 50
40 0
20 10
1 0 1 0 0
```

Column 1 theek do late gharon ke liye bada hai, isliye ek cut saare 5 sahi batata hai, jabki base 2 galtiyan karta hai.

## Samasya samjho

- Dono dishaayein ginti hain: chhoti value bhi late ghar ki nishani ho sakti hai.
- Score base se neeche kabhi nahi jaata, kyunki saari values se bahar ka cut sabko ek hi baat bolta hai.
- Shak base ki galtiyon se naapa jaata hai, saare gharon se nahi.

> **Note:** Shak wala column hamesha galat nahi hota. Wo ye poochhne ki wajah hai ki number kab likha gaya tha.

## Hal tak pahuncho

### Example 1: pichhle payment ke baad ke din

Values 2, 5, 5, 9 aur jawab 1, 1, 0, 0. 2 ke baad: baayein 1 late ghar aur daayein 2 baaki, to ulte niyam ke 1 + 2 = 3 sahi. Doosre 5 ke baad: baayein 2 late ghar, daayein 1 baaki, phir se 3 sahi. Score 0.75 hai.

**Kyun ye example?** Dono barabar values ke jawab alag hain, isliye koi cut perfect nahi ho sakta.

### Brute force

Har cut ke liye dobara gino. 50,000 gharon par ek hi column ke 2.5 billion steps hain.

### Optimal

Har column ko sort karo aur jawab saath le chalo. Running sum batata hai ki har jagah ke baayein kitne late ghar hain; baayein ke baaki ghar aur daayein ke late ghar sahi hain. Ulte niyam ko `n` minus wo milta hai. Sirf wahi jagah rakho jahan agli value alag ho, sabse achha lo, aur aakhri tulna poore numbers mein karo.

## Code likho

Input padho, `column_scores` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(d · n log n) hai aur extra space O(n · d) hai.

Aam galti: Barabar values ke beech ki jagah padh lena. Isse aisa cut ban jaata hai jo hai hi nahi, aur shor bhi hoshiyar dikhta hai.

**Kisi feature ki taareef se pehle poochho ki use itna pata kaise hai.**
