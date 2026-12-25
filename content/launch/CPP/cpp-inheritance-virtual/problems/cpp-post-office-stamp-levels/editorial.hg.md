## Samasya

**Teen level ka object bante aur tootte waqt virtual call kya deti hai?**

```text
Input   Output
2       Letter in 7
1 7     pay 7
2 5     Letter out 7
        Letter in 5
        Registered in 25
        pay 25
        Registered out 25
        Letter out 5
```

Simple letter mein ek hi level hai. Registered wala pehle `Letter` ki tarah banta hai, isliye uski pehli line simple fee dikhati hai.

## Samasya samjho

- Constructors sabse purane parent se maangi gayi class tak chalte hain.
- Destructors bilkul ulte order mein chalte hain.
- `pay` poore bane hue object se poocha jaata hai.

> **Note:** child ka constructor kabhi parent se pehle nahi chalta.

## Hal tak pahuncho

### Example 1: weight 4 ka express letter

Pehle `Letter` banta hai: object abhi sirf letter hai, `fee()` 4 deta hai. Phir `Registered`: ab `fee()` uska version hai, 4 plus 20. Phir `Express`: 72. Destroy `Express` se shuru hota hai, abhi bhi 72, phir express hissa gaya aur `Registered` ko 24 dikhta hai, aur aakhir mein `Letter` ko phir 4.

**Kyun ye example?** ek hi object ke andar usi call ne teen alag answers diye.

### Brute force

Har level ka formula uske constructor mein likho aur print karo. Numbers wahi aayenge, par kisi charge ko badalne par kai jagah badalna padega.

### Optimal

Jahan line print karni hai wahan bas `fee()` call karo. Class X ke constructor ya destructor ke dauraan object X hi gina jaata hai, isliye virtual call kisi aise child tak nahi jaati jo abhi bana nahi ya ja chuka hai. Har override apne parent ka `fee()` call karke jodta ya guna karta hai. `protected` se children ko weight dikhta hai, aur virtual destructor ke saath `make_unique` saare level saaf karta hai.

## Code likho

Ek `Express` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: ye sochna ki parent constructor child ki fee print karega, jaisa kuch doosri languages mein hota hai.

**Constructor ya destructor ke andar virtual call usi class ke level par rehti hai.**
