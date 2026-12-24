## Samasya

**Kam se kam m digits wale prefix rules se saare spam numbers block karo, bina kisi customer ko chhue.**

```text
Input   Output
4 2 2   2
9812
9845
7700
9812
9900
7012
```

98 do spam numbers ko aur 77 teesre ko cover karta hai, to 2 rules kaafi hain aur 1 kam hai.

## Samasya samjho

- Rule kam se kam `m` digits ka hona chahiye.
- Rule unsafe hai agar koi customer number usse shuru hota hai.
- `m` se chhota spam number kabhi block nahi ho sakta, to jawab `-1` hai.

> **Note:** Chhota safe rule wo sab block karta hai jo usi number ka lamba rule karta, aur shayad zyada bhi.

## Hal tak pahuncho

### Example 1: ek customer do spam numbers ko alag karta hai

m = 1, spam 34 aur 35, customer 30. Shuru 3 customer ka hai. To 34 ko rule 34 aur 35 ko rule 35 chahiye, yaani 2 rules.

**Kyun ye example?** Ek customer rules ko lamba kar sakta hai, aur tab wo share nahi hote.

### Brute force

Size 1 se shuru karke possible rules ke group try karo jab tak sab spam block na ho. Groups bahut tezi se badhte hain, to ye sirf chhoti lists par chalta hai.

### Optimal

Har customer number ka har shuru store karo. Har spam number ke liye length `m`, `m + 1` aise try karo jab tak shuru store me na ho. Wahi uska best rule hai. Do alag best rules ek doosre ke andar nahi ho sakte, kyunki chhota wala pehle mil jaata. Isliye alag rules gino. Trie bhi yahi karta hai.

## Code likho

Input padho, `fewestRules` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:block-spam-numbers-by-prefix-run]]

Time complexity O(total digits) hai aur extra space O(total digits) hai.

Aam galti: minimum length bhool jaana, ya har spam number ke liye ek rule ginna.

**Har bad string ka sabse chhota safe prefix hi chahiye.**
