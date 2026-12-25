## Samasya

**Har counter ki ek row mein chaar alag summaries, har ek apne naam ke saath, kaise banayein?**

```text
Input       Output
1           2
4           chai 2 5 50 4
dosa 2 40   dosa 2 5 170 3
chai 1 10
dosa 3 30
chai 4 10
```

`chai` ki do slips mein 10 rupaye wali 1 aur 4 plates hain, to 5 plates, 50 rupaye aur sabse badi slip 4 ki. `dosa` ki do slips mein 5 plates hain jinke 170 rupaye bante hain.

## Samasya samjho

- Price har slip par alag ho sakta hai, ek hi counter par bhi.
- `slips` rows ginta hai, jabki `plates` `qty` ki values jodta hai.

> **Note:** paisa har slip par pehle nikalna hai, jodne se pehle.

## Hal tak pahuncho

### Example 1: ek counter par do price

Ek counter ki do slips hain: 100 rupaye wali 1 plate aur 10 rupaye wali 5 plates. Money column 100 aur 50 hai. Grouping se `slips` 2, `plates` 6, `rupees` 150 aur `biggest` 5 aata hai. Saari 6 plates ko ek price se guna karte to 600 ya 60 aata, dono galat.

**Kyun ye example?** isse dikhta hai ki pehle jodne aur baad mein guna karne se pata kho jaata hai ki kis plate ka kya price tha.

### Brute force

Counter ke naam ikattha karo, phir har naam ke liye saari slips dobara dekh kar jodo. Jawab sahi aata hai, par counters zyada hon to wahi slips baar baar padhi jaati hain, aur har column ka code haath se likhna padta hai.

### Optimal

Pehle `assign` se `money` column banao, jo diye hue frame ko nahi badalta. Phir `counter` par group karke `agg` ek baar call karo. Har keyword ek output column banta hai, aur uska pair batata hai ki kaunsa column padhna hai aur kaunsa function lagana hai. `as_index=False` se key column hi rehti hai, aur `groupby` keys ko khud sort karta hai.

## Code likho

Input padho, `counter_summary` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: plates ke `sum` ko kisi ek price se guna karna, ya `nunique` se ginna, jo repeat values chhod deta hai.

**Ek `agg` call, aur har chahiye column ke liye ek keyword.**
