## Samasya

**Pata karo ki push wala training loop sirf ek step tak sahi kyon hai, aur use theek karo.**

```text
Input     Output
1         0.5000000
1 1 2
0.5 0.5
4
0
1
```

Step 1 ke baad weight 2 aur push -2 hai. Ghata hua push -1 spot 1 par le jaata hai, jiska slope 1 push ko -1.5 aur weight ko 0.5 banata hai. Bigda program 4 - 1 = 3 ko spot maanta hai.

## Samasya samjho

- Push zero se shuru hota hai, isliye step 1 mein spot shuruaati weight hi hai.
- Slope ko rows ki ginti `n` se divide karte hain, weights ki ginti se nahi.
- Sirf aakhri weights return hote hain.

> **Note:** Loss ka girna ye saabit nahi karta ki training loop sahi hai. Haath se kiya chhota case karta hai.

## Hal tak pahuncho

### Example 1: zero push

Slope = jagah, rate 0.5, `mu = 0`, shuruaat 8 lo. Sahi: 8, 4, 2. Program: step 1 par 4 aata hai, par uska agla spot abhi bhi 8 hai, isliye step 2 phir -4 hilta hai aur 0 par pahunchta hai.

**Kyun ye example?** Bina push ke spot khud weight hona chahiye, isliye koi aur value galti ko akele dikha deti hai.

### Brute force

Rule ko rows aur weights ke loops se chalao. 100,000 entries aur 1,000 steps par ye 200 million multiplications hain, plain Python mein bahut dheema.

### Optimal

Loop padho aur har `w` par likho ki purana hai ya naya. Agle spot wali line `w` ko hilne se pehle padhti hai, isliye har slope ek move der se naapa jaata hai. Pehle weights hilao, phir unse spot banao. Bhaari jod do matrix products kar dete hain.

## Code likho

Input padho, `train` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(steps · n · d) hai aur extra space O(n + d) hai.

Aam galti: Spot ko `w` rakh dena. `mu = 0` par ye sahi hai, par phir slope aage nahi dekhta.

**Loop mein har variable se poochho ki wo is step se pehle ka hai ya baad ka.**
