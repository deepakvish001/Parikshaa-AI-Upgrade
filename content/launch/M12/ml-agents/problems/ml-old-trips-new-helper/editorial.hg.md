## Samasya

**Purane helper ki trips se naye helper ka score andaazo, aur batao ki andaaza sach mein kitni trips par tika hai.**

```text
Input                  Output
1                      3.000000 4.371429 1.324324
2 2 2 0.5 3
0.800 0.200
0.500 0.500
2 1
0 1 0
0 1 1
0.4000 0.2500 0.4000
2 6 1
```

Step 1 par 3.5 weight mein se 3 trip 1 ke paas hai, isliye uske 6 points lagbhag akele gine jaate hain aur do trips sirf 1.32 ke barabar hain.

## Samasya samjho

- Step ka weight sirf us tak ke chunaav se banta hai.
- Khatam trip neeche wale sum mein apne aakhri weight ke saath rehti hai.
- Sabse chhota $N_t$ kam ho to matlab: is score par bharosa mat karo.

> **Note:** Weights ke sum se baantne par andaaza average mein thoda galat hota hai, par trips ki ginti se baantne se kahin zyada tika hua.

## Hal tak pahuncho

### Example 1: ek step ki do trips

Naya helper ek tool 0.6 chance se chunta hai; purane ka chance trip 1 mein 0.2 aur trip 2 mein 0.6 tha. Weights 3 aur 1 hain. 10 aur 2 points ke saath score (30 + 2) / 4 = 8 hai, jabki saada mean 6 hai. Ginne laayak trips 16 / 10 = 1.6 hain.

**Kyun ye example?** Trip 1 purane helper ke liye kam hone wali thi aur naye ke liye aam, isliye wo teen ki taraf se bolti hai.

### Brute force

Exact fractions ke saath formula par chalo. 300 steps ke baad har fraction mein saikdon digits hain, aur har trip unhe har step par phir guna karti hai.

### Optimal

Ratios ke logarithm ek table mein rakho, har trip ki ek row, uske ant ke baad ki jagahon mein 0: tab row par running sum khud aakhri weight rakhta hai. `clip` ke logarithm par kaato. `np.exp` se pehle har column ka sabse bada value ghatao; upar aur neeche ka wahi factor dono formula mein kat jaata hai, aur kuch gayab nahi hota.

## Code likho

Input padho, `score_new` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(E T) hai aur extra space O(E T) hai.

Aam galti: Ratios ko seedha guna karna. Jis step ke saare weights $10^{-400}$ ke paas hon wo khaali lagta hai, aur jo product bahut bada ho wo infinity ban jaata hai aur kabhi wapas nahi aata.

**Naya helper jo karta usko tolo, aur hamesha poocho ki kitni trips bachi hain.**
