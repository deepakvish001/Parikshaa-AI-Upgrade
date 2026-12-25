## Samasya

**Belt ko 1, 2 ya 3 padosiyon ke groups me baantne ka sabse sasta tareeka batao.**

```text
Input            Output
5 15             115
40 30 20 50 10
```

Group `40 30 20` 70 deta hai kyunki 20 free hai. Pair `50 10` 45 deta hai. Milakar 115, aur koi doosra baantna isse kam nahi.

## Samasya samjho

- Groups belt ke kram me padosiyon se bante hain.
- Pair ka daam kabhi 0 se neeche nahi.
- Teen ke group me sirf sabse sasta saaman free hai.

> **Note:** Ek jagah ka faisla, jaise hamesha teen lena, baad ke liye kharab saaman chhod sakta hai. Isliye aakhri group ke saare vikalp milao.

## Hal tak pahuncho

### Example 1: beech me do mehnge saaman

Daam 1, 100, 100, 1 aur `d = 0` lo. Ek saaman ka best 1 aur do ka 101 hai. Teen ke liye triple 200 deta hai, jo 201 se behtar hai. Chaar ke liye single par khatam karne se 201, pair se 101 + 101 = 202, aur triple se 1 + 200 = 201. Jawab 201 hai.

**Kyun ye example?** Pehle `1 100 100` kaatna lubhata hai, aur walk dikhata hai ki har ending check karni padti hai.

### Brute force

Sizes 1, 2 aur 3 ke har baantne ko aazmao. Tareeke `n` ke saath 1.8 ki power jaise badhte hain, to 40 saaman bhi bahut der lete hain.

### Optimal

Aakhri saaman wale group ko dekho. Uska size 1, 2 ya 3 hai, aur usse pehle ka hissa ek chhota belt hai jo pehle hi solve ho chuka. To `best[i]` teeno vikalpon me sabse kam hai. Ise 1 se `n` tak bharo aur `best[n]` print karo. Total 100000 guna ek billion tak ja sakta hai, to 64-bit lo.

## Code likho

Input padho, `lowestBill` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bill-combo-offers-lowest-total-run]]

Time complexity O(n) hai aur extra space O(n) hai.

Aam galti: "ek free" best lagta hai isliye shuru se teen-teen ke group lena. Pair ki chhoot ya baad ka behtar kaat zyada bacha sakta hai.

**Jab belt chhote tukdon me katta hai, aakhri tukda tay karo aur chhote jawab dobara use karo.**
