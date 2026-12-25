## Samasya

**Ids aati rahein tab bhi chaining wali phone book ko tez kaise rakhein?**

```text
Input      Output
5          555 2
1 10 555   999 2
1 7 222    ids 2 buckets 1
2 10
1 10 999
2 10
```

Dono ids ek hi bucket mein girti hain, aur 7 baad mein juda, isliye wo head par hai aur 10 doosre number par.

## Samasya samjho

- Sirf nayi id ginti badalti hai, isliye sirf nayi id table badha sakti hai.
- Node ki jagah judne aur move hone ke order par tikti hai.

> **Note:** `m` badalne par id ka bucket bhi badal jaata hai.

## Hal tak pahuncho

### Example 1: pehli baar badhna

Ek bucket mein 5, phir 8, phir 2 store karo. Teesri id se ginti 3 hui, jo 2 se zyada hai, to 3 buckets banao. Purani list 2, 8, 5 hai. 2 move hokar bucket 2 mein gaya. 8 bhi bucket 2 ke head par, 2 se pehle. 5 use bhi aage. Teeno bucket 2 mein 5, 8, 2 ke order mein hain.

**Kyun ye example?** head par daal kar move karne se list ka order ulta ho jaata hai.

### Brute force

Sab kuch ek list mein rakhna sahi hai par dheema. 35000 ids par ek look-up 35000 nodes chal sakta hai, aur bahut saare look-up milkar karodon steps ban jaate hain.

### Optimal

Bucket array heap par rakho. Naya node judne ke baad ginti ko `2 * m` se milao. Badhane ke liye `2 * m + 1` khaali heads allocate karo, har node ko order mein nikaalo aur nayi list ke head par lagao. Nodes wahi rehte hain; sirf purana array free hota hai. Badhne ka kharcha ids ki ginti jitna hai, par ye kabhi kabhi hota hai, isliye average kharcha chhota rehta hai.

## Code likho

Input padho, `putNumber` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) on average hai aur extra space O(n) hai.

Aam galti: `p->next` save kiye bina badal dena, jisse baaki list kho jaati hai.

**Hash table tabhi tez hai jab uski lists chhoti hon.**
