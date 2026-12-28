## Samasya

**`n` arrows ke sign wale volume ka sign aur uske size ka natural log batao.**

```text
Input   Output
2       1 1.609438
2       -1 1.609438
3 1
1 2
2
1 2
3 1
```

Pehli table 6 minus 1 deti hai, yaani 5. Doosri mein dono rows ne jagah badli hai, isliye wahi patch doosri taraf se dikhta hai aur area minus 5 hai.

## Samasya samjho

- Sign `0` sirf chapte patch ke liye hai, aur uska log 0 print hota hai.
- Log 0 ke saath sign `1` ya `-1` ho to size theek 1 hai.
- "Chapta" ki seema table ke saath badhti hai: wo uske sabse bade number ka ek hissa hai.

> **Note:** ML code ko ye number kai dimensions wali bell curve mein chahiye, jahan sirf iska log kaam aata hai.

## Hal tak pahuncho

### Example 1: ek swap wala patch

Rows 1, 4 aur 2, 3. Pehle column mein bada number 2 hai, isliye swap: sign minus ho gaya. 1, 4 se 2, 3 ka aadha ghatao: 0, 2.5 bacha. Diagonal 2 aur 2.5 hai, product 5, isliye area minus 5. Haath se: 3 minus 8 yaani minus 5.

**Kyun ye example?** Isme teeno baatein lagti hain, aur 2 × 2 ka formula ise jaanch leta hai.

### Brute force

Har row aur column se ek ek number wale saare sign wale products jodo. Wo n! hote hain: 20 rows par 2 billion billion se zyada.

### Optimal

Sabse bade divisor ke saath ek ek column saaf karo. Guna ghatane se kuch nahi badalta, swap sign palatta hai. Ant mein size diagonal ka product hai, isliye uska log logs ka sum hai.

## Code likho

Input padho, `patch_size` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^3) hai aur extra space O(n^2) hai.

Aam galti: Pehle diagonal ka product lena aur log ant mein. 200 rows par product 1e308 paar karke infinity ho jaata hai.

**Ek haath mein sign rakho aur doosre mein logs ka sum.**
