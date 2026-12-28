## Samasya

**Har start ke liye chhoti hoti list ka pehla step dhoondho jo loss ko kaafi giraaye, aur uske baad ka loss batao.**

```text
Input                Output
1                    1.000000000 0.011187421
1 1 3 4 0.5 0.5 10   0.000000000 0.000000000
1 0                  2.000000000 0.143129722
0.75
0
-2.4
```

0.75 se step 2 loss ko 0.25 se 0.097 tak giraata to hai, par itne lambe step ka waada zyada tha; step 1 waada nibhaata hai.

## Samasya samjho

- Rule ek seedhi line se tulna karta hai: step jitna lamba, loss ko utna zyada girna hai.
- List mein `most + 1` steps hain, kyunki $s_0$ khud bhi try hota hai.
- Ek hi case ke do starts alag alag steps par ruk sakte hain.

> **Note:** Start ke paas loss lagbhag $s \|g\|^2$ girta hai. $c$ 1 se kam hone par rule uska sirf ek hissa maangta hai, isliye kaafi chhota step hamesha achha hota hai, jab tak slope 0 na ho.

## Hal tak pahuncho

### Example 1: 0.75 ka miss, pehla step 4

Loss 0.25, slope 0.6, square 0.36, c 0.5, q 0.5. Step 4 ke liye loss zyada se zyada 0.25 - 0.72 hona chahiye, jo koi loss nahi ho sakta. Step 2 ko -0.11 chahiye: nahi. Step 1 ko 0.07 chahiye aur wo 0.011 chhodta hai: achha.

**Kyun ye example?** Isme ek step loss ko giraata hai aur phir bhi mana ho jaata hai.

### Brute force

Har start aur har step ke liye loss rows se nikalo. 4,000 starts, 61 steps, 200 rows aur 6 features par ye lagbhag 300 million chhote steps hain, plain Python mein bahut dheema.

### Optimal

Saare misses ek table mein rakho, har start ka ek column. Saare starts ke slopes ek matrix product hain, aur step ki ek unit par misses ka badlaav bhi, `X @ G`. Naye step ke liye us table ka ek multiple ghatao aur columns ka mean lo. Mask un starts ko rakhta hai jo intezaar mein hain; jo khush ho gaya wo apna step store karke mask se nikal jaata hai.

## Code likho

Input padho, `first_good_steps` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n p (d + most)) hai aur extra space O(n p) hai.

Aam galti: Ek saanjha step tab tak chhota karna jab tak saare starts khush na hon. Phir aasaan starts sabse mushkil start ki wajah se rengte hain.

**Lamba try karo, theek giravat maango, aur jawab na ho tabhi chhota karo.**
