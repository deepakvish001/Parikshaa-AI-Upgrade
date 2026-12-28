## Samasya

**Kai word lines ko saath badhao aur unhe aise score se rank karo jo unki lambai ke saath insaaf kare.**

```text
Input          Output
2              2
3 2 3 1        -0.700000 1 0
-3 -1 -1.5     -0.700000 1 2 0
-0.4 -2 -0.8   1
-0.3 -1 -3     -1.400000 1 0
3 1 3 0
-3 -1 -1.5
-0.4 -2 -0.8
-0.3 -1 -3
```

Line `1 0` step 2 mein poori ho gayi aur step 3 mein bhi jeetti hai, kyunki `1 2 0` sirf barabar score tak pahunchti hai aur tie haar jaati hai.

## Samasya samjho

- End word lambai mein bhi gina jaata hai aur sum mein bhi.
- Poori line `beam` jagahon mein se ek leti hai.
- Aakhri step par khuli lines bhi return ho sakti hain.

> **Note:** Zaroori nahi ki result sabse achhi line ho. Kamzor shuruaat wali achhi line jaldi baahar ho sakti hai; bada `beam` ise kam karta hai.

## Hal tak pahuncho

### Example 1: lambai ka rule kaam par

Line A poori hai, sum -2 aur 2 words. Line B ka sum -2.7 hai aur 3 words. Seedhe sum se A aage hai. Alpha 1 ke saath A ka -1 hai aur B ka -0.9, isliye B aage hai.

**Kyun ye example?** Isse dikhta hai ki dono sums wahi rehne par bhi order palat sakta hai.

### Brute force

Saari lambi lines likho aur har sum pehle word se phir jodo. 50 lines, 200 words aur 40 steps par ye 400,000 lambi lists banata hai.

### Optimal

Har line ka seedha sum saath rakho, divide kiya hua score kabhi nahi, kyunki divisor lambai ke saath badalta hai. Ek array operation ek line ke saare agle words ko score karta hai. Unmein se zyada se zyada `beam` bach sakte hain, isliye sirf wahi saajhi list mein jaate hain. Use rounded score se sort karo, phir words se.

## Code likho

Input padho, `best_lines` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(longest * beam * V log V) hai aur extra space O(beam * (beam + longest)) hai.

Aam galti: Poori line ko abhi ke step ki lambai se divide karna. Sum zero se neeche hai, isliye line sirf intezaar karke upar chadh jaati.

**Sums yaad rakho, scores milao, aur poori lines ko apni jagah bachane do.**
