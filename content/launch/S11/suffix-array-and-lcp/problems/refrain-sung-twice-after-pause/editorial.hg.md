## Samasya

**Wo alag tukde gino jinki do copies hon aur beech me kam se kam `g` sur hon.**

```text
Input   Output
abcab   3
1
```

`abcab` me 1 ke pause ke saath `a`, `b` aur `ab` time par lautte hain. Baaki har tukda ek hi baar aata hai.

## Samasya samjho

- Copies overlap nahi karni chahiye, aur beech me `g` aur sur hone chahiye.
- Tukda ek hi baar ginte hain.
- Faisla karne ke liye sirf pehli aur aakhri copy chahiye.

> **Note:** Agar pehli aur aakhri copy kaafi door hain to tukda tek hai; warna koi aur joda usse door nahi.

## Hal tak pahuncho

### Example 1: kai lengths wala ek block

`abcxabc` aur g 1 lo. Tukde `a`, `ab`, `abc` jagah 1 aur 5 se shuru hote hain, aur `abc` ko 3 + 1 = 4 ka gap chahiye, jo hai. To teeno ginte hain. `b` aur `bc` 2 aur 6 se, aur `c` 3 aur 7 se shuru hota hai. Jawab 6.

**Kyun ye example?** Jo tukde hamesha saath aate hain unki pehli aur aakhri copy same hoti hai, to ek block kai lengths ka jawab deta hai.

### Brute force

Har length ka har tukda kaato aur uska pehla start yaad rakho. 100000 ek jaise suron par ye karib 10^14 letters copy karta hai.

### Optimal

Sorted order me kisi tukde se shuru hone wale suffix ek block banate hain. Blocks ek doosre ke andar hote hain, aur LCP array par stack har ek ko ek baar dekhta hai. Andar ki depth `d` aur bahar ki depth `o` wala block `o + 1` se `d` length ke tukde dikhata hai, sabke starts same. Sabse chhota start `low` aur bada `high` ho to length `L` tab chalti hai jab `L ≤ high - low - g`. To block `min(d, high - low - g) - o` jodta hai jab ye positive ho. Band hota block `low` aur `high` bahar wale block ko deta hai.

## Code likho

Input padho, `countReturning` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:refrain-sung-twice-after-pause-run]]

Time complexity O(n log n) hai aur extra space O(n) hai.

Aam galti: sirf padosi suffixes milana. Kisi tukde ke sabse door wale starts sorted order me door ho sakte hain.

**LCP intervals un substrings ko ek saath rakhte hain jinke saare occurrences same hain.**
