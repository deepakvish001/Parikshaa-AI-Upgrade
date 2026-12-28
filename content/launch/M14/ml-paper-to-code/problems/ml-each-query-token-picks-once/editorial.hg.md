## Samasya

**Har query token ke sabse achhe mel se har document ko score do, aur har query ke liye sabse achhe kuch documents return karo.**

```text
Input             Output
1                 2
4 2 2 3 1 2 3 1   2 0 1
1                 1.40000000 1.00000000
0 1
0 2
3 4
1 0
0 0
0 0
1 2
2 3 1
1 1
1 3
```

Bhara hua token document 0 ko 0.8 aur deta hai, isliye wo 1.4 se jeetta hai, jabki poocha gaya word khud document 1 mein hai.

## Samasya samjho

- Places poore document mein gini jaati hain, punctuation hatne se pehle.
- Bhare hue tokens yahan asli query tokens hain; alag places par unke vectors alag hain.
- Jis document mein kuch store nahi hua wo chhod diya jaata hai, uska score 0 nahi hota.

> **Note:** Paper mein bhare hue tokens query ko halka sa badhate hain: model wahan kaam ka extra matlab rakhna seekhta hai.

## Hal tak pahuncho

### Example 1: ek query, do chhote documents

Query mein do vectors hain. Document 0 pehle ke liye 0.9, 0.2 aur doosre ke liye 0.1, 0.4 deta hai: 0.9 + 0.4 = 1.3. Document 1 mein ek vector hai, 0.7 aur 0.7: 1.4 jeetta hai.

**Kyun ye example?** Ek vector jo dono tokens se theek milta hai, ek token ke perfect mel ko hara sakta hai.

### Brute force

Loop mein har query token ko har stored vector se milao. 40 queries, 32 tokens, 100,000 vectors aur har ek mein 16 numbers, yaani 2 billion steps.

### Optimal

Saare documents ke stored vectors ek ke upar ek rakho aur yaad rakho ki har document kahan shuru hota hai. Is table ka query ke vectors se ek product saare mel de deta hai. `np.maximum.reduceat` har document ke block ka maximum leta hai, aur query tokens par sum scores deta hai. Sirf sort ke liye unhe 9 decimals tak round karo, kyunki barabar documents ki aakhri bit alag ho sakti hai, aur stable sort lo.

## Code likho

Input padho, `search` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(queries · nq · tokens · d), in whole-matrix steps hai aur extra space O(tokens · (d + nq)) hai.

Aam galti: Encode karne se pehle punctuation hata dena. Uske baad ke tokens doosri places par chale jaate hain aur unke vectors badal jaate hain.

**Saare tokens rakho, ek baar guna karo, aur har query token ko har document mein ek baar chunne do.**
