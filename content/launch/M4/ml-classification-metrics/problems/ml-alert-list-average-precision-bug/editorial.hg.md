## Samasya

**Average precision ke program ki do galtiyan dhoondho aur use har list ke liye sahi karo.**

```text
Input                                Output
1                                    0.450000
5
0.7000 0.2000 0.9000 0.6000 0.4000
1 1 0 0 0
```

Koi score barabar nahi aur sabse upar wala account sahi hai, isliye koi galti dikhti nahi: 0.25 + 0.2 = 0.45.

## Samasya samjho

- Precision flag kiye accounts ko dekhta hai, recall saare frauds ko.
- Jis stop par naya fraud na mile wo kuch nahi jodta.
- Barabar scores ek hi stop banate hain, chahe unme kitne bhi accounts hon.

> **Note:** Random order wali list ko lagbhag utna mark milta hai jitna usme fraud ka hissa hai, 0.5 nahi. Isliye sau mein ek account fraud ho to 0.2 bahut achha mark hai.

## Hal tak pahuncho

### Example 1: sabse upar tie

Scores 0.8 (fraud), 0.8 (sahi), 0.3 (fraud). Stop 0.8 par 2 flag, 1 fraud: precision 0.5, recall 0.5, box 0.25. Stop 0.3 par 3 flag, 2 fraud: precision 0.666667, recall 1, box 0.333333. Mark 0.583333 hai.

**Kyun ye example?** Yahan dono galtiyan dikhti hain. Diya hua program pehla fraud gira deta hai aur 0.333333 print karta hai.

### Brute force

Har alag score ke liye flag hue accounts aur frauds dobara gino. Ye text ko shabd dar shabd follow karta hai, par 60,000 accounts par billions of steps lag sakte hain.

### Optimal

Ghatte score mein sort karo aur frauds ka running count lo; har row ka precision aur recall usi se aata hai. Pehli galti: program har row ko stop maanta hai. Row tabhi rakho jab agla score alag ho, phir tie ke andar ka order matter nahi karta. Doosri galti: padosiyon ke farq ek step kam dete hain, aur khoya hua step 0 se pehle stop tak ki chadhai hai. Recalls ke aage ek 0 rakho.

## Code likho

Input padho, `average_precision` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: Ties ko ek fixed tareeke se sort karna, jaise sahi pehle. Mark badalna band ho jaata hai, par rehta galat hi hai.

**Jo mark rows ke order par nirbhar ho wo aisi cheez padh raha hai jo koi line nahi kar sakti.**
