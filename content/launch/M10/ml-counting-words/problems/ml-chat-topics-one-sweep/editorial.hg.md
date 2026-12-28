## Samasya

**`S` sweeps chalao jo har free token ka topic dobara nikalte hain, aur topics ke saath har topic ke word shares return karo.**

```text
Input             Output
1                 0 1 0 0
4 2 3 2 1 1       0.333333 0.333333 0.333333
1 1               0.250000 0.500000 0.250000
0 0 1 1
0 1 1 2
0 1 1 0
0 0 0 1
0.2 0.6 0.2 0.1
```

Token 2 topic 1 se topic 0 mein jaata hai, kuch isliye bhi ki usi chat ka pinned token 3 pehle se topic 0 mein hai.

## Samasya samjho

- Token khud ko vote nahi deta: wo pehle ginti se nikalta hai.
- Baad ke tokens usi sweep mein pehle nikle topics ko dekhte hain.
- Pinned tokens ka draw kabhi nahi hota, par unki ginti baaki tokens ko kheenchti hai.

> **Note:** Pehla factor poochta hai ki ye chat kis baare mein hai, doosra ki word us topic ke liye kitna aam hai. Topic ko dono mein achha hona chahiye.

## Hal tak pahuncho

### Example 1: ek chat mein word "wicket"

Do topics, `alpha` 1 aur 1, `beta` 1, `V` = 2. Token ke bina uski chat ki ginti 3 aur 0 hai, word ki 1 aur 1, totals 4 aur 2. Weights: 4 · 2/6 = 1.333 aur 1 · 2/4 = 0.5. u = 0.8 par r = 1.467, jo 1.333 se upar hai, isliye topic 1 nikalta hai.

**Kyun ye example?** Yahan kam chance wala topic jeetta hai: draw maximum nahi hota.

### Brute force

Har token ke liye saare tokens par chal kar sab kuch dobara gino. 5,000 tokens aur 4 sweeps par ye har topic ke liye 100 million visits hain.

### Optimal

Token ke nikalne par sirf teen cells badalte hain aur lautne par teen. Chat by topic, word by topic aur topic totals rakho. Saare topics ke weights ek row, ek column aur totals se bante hain, isliye ek token par sirf `K` chhote steps lagte hain. Tokens ka loop rehna zaroori hai, kyunki har draw pichhle par nirbhar hai.

## Code likho

Input padho, `sweep_topics` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(S · n · K) hai aur extra space O(D · K + K · V) hai.

Aam galti: Poore sweep ke weights purani ginti se ek saath nikalna. Ye tez hai, par doosra method hai jiske results alag hain.

**Ek ko nikalo, baaki ko dekho, draw karo, wapas daalo: yaad sirf ginti rakhni hai.**
