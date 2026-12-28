## Samasya

**Tokens chunks mein aate rahein aur har token ka attention output wahi ho jo poore run mein aata.**

```text
Input       Output
1           2.000000
3 1 1 1 2   3.000000
2 1         5.000000
0
1
1
2
4
9
```

Outputs 2, 3 aur 5 values 2, 4, 9 ke running mean hain; aakhri ko us chunk ki values chahiye jo ja chuka hai.

## Samasya samjho

- Baad wala token purane token ki key aur value use karta hai, query kabhi nahi.
- Purana output kabhi nahi badalta, kyunki koi token aage nahi dekhta.
- Ek chunk ke andar bhi tokens ko apne baad wale nahi dikhne chahiye.

> **Note:** Isi wajah se answers tezi se stream hote hain: ek decode step ek query, ek key aur ek value banata hai.

## Hal tak pahuncho

### Example 1: do chunks

3 rows rakhi hain, phir 2 ka chunk aata hai. Scores ka shape (2, 5) hai. Pehla naya token columns 1 se 4 use kar sakta hai, doosra saare 5.

**Kyun ye example?** Dono hisse dikhte hain: rakhi hui rows aur chunk ka chhota triangle.

### Brute force

Har chunk par poora attention dobara chalao. 4,000 akele tokens par ye kul 20 billion se zyada scores hote hain.

### Optimal

Do badhte tables rakho, keys aur values. Chunk ke liye uske teen chhote tables banao, keys aur values ko rakhi hui rows ke neeche jodo, aur sirf nayi queries ke scores nikalo. Har naye token ke baad wale columns mask karo, row ka sabse bada score ghatao, exponential lo, normalise karo aur values se multiply karo.

## Code likho

Ek `CachedHead` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(n^2 (k + m)) hai aur extra space O(n (k + m)) hai.

Aam galti: Mask chhod dena kyunki akele naye token ko uski zaroorat nahi. Prompt bhi ek chunk hai, aur usme kai tokens hain.

**Keys aur values rakho, queries phenko, mask khiskao.**
