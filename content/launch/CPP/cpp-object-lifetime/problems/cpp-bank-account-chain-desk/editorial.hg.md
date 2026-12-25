## Samasya

**Calls ki chain asli account par kaam karti rahe, aur account badal bhi sake, ye kaise ho?**

```text
Input                 Output
2 2                   1 5
10 20                 2 29
1 3 d 5 w 100 t 2 8   5 29
1 2 r 2 d 1
```

Deposit se 15 hote hain, 100 ka withdrawal mana ho jaata hai, aur transfer account 1 se 8 aur fee 2 leta hai. Doosri chain poochti hai kaun ameer hai, account 2 ke paas 28 hain, isliye 1 ka deposit wahan jaata hai.

## Samasya samjho

- Har function reference return karta hai, copy kabhi nahi.
- Mana hua operation bhi account return karta hai, isliye chain chalti rehti hai.

> **Note:** khud ko transfer address se pehchana jaata hai, amount se nahi.

## Hal tak pahuncho

### Example 1: account badalne wali chain

Accounts mein 4 aur 9 hain. Chain `r 2 t 1 7` account 1 se shuru hoti hai, 9 > 4 isliye account 2 par jaati hai, phir 7 wapas bhejti hai: account 2 mein 9 - 9 = 0 aur account 1 mein 11.

**Kyun ye example?** `richer` ke baad transfer wahi account bharta hai jo return hua, shuru wala nahi.

### Brute force

Balances list mein rakho aur current account ka index sambhalo. Answers wahi aate hain, par har caller ko index khud track karna padta hai.

### Optimal

`this` call wale object ko point karta hai, isliye `return *this` wahi object `Account&` ban kar wapas deta hai. `richer` do maujood objects mein se ek deta hai, `other` ya `*this`. `transfer` mein `&to == this` matlab bhejne aur lene wala ek hi account hai.

## Code likho

Ek `Account` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(sum of k) hai aur extra space O(n) hai.

Aam galti: khud ko transfer par fee kaatna, ya fee ke bina sirf `x` check karna.

**`*this` reference se lautao, chain asli object par rahegi.**
