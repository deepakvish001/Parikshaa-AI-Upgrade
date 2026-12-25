## Samasya

**Aisi class kaise likhoge jo har `next` par route ka ek naam, jaate aur aate hue, announce kare?**

```text
Input           Output
3 7             yes
ana bel cot     ana
1 1 1 1 1 1 1   bel
                cot
                bel
                ana
                end
                end
```

`ana bel cot` mein paanch announcements hain. Chhathi aur saatvi call safar ke baad aati hain, isliye dono `end` print karti hain.

## Samasya samjho

- Route mein `2n - 1` announcements hain.
- Dono trains names ki list share karti hain par apni jagah nahi.

> **Note:** jo iterator khatam ho gaya wo khatam hi rehta hai.

## Hal tak pahuncho

### Example 1: do station ka route

Stations `p q` lo, to teen announcements hain. Step 0 `n` se chhota hai, index 0 se `p` milta hai. Step 1 se `q`. Step 2 lautte raaste par hai: index `2 * 2 - 2 - 2 = 0`, yaani `p`. Step 3 barabar hai `2n - 1` ke, isliye `StopIteration` raise hota hai aur step nahi badalta.

**Kyun ye example?** isme mod bhi hai, lautte ka ek naam bhi, aur ant bhi.

### Brute force

Poora safar list bana lo, `s + s[::-1][1:]`, aur usme aage badho. Theek hai, par route copy hota hai; ek step number kaafi hai.

### Optimal

`__init__` mein list aur `self.step = 0` rakho. `__iter__` `self` return karta hai. `__next__` mein step `2n - 1` tak pahunch gaya ho to `StopIteration` raise karo. Warna index nikalo: jaate waqt step hi, lautte waqt `2n - 2 - step`. Phir step mein 1 jodo.

## Code likho

Ek `RoundTrip` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: step ko class par rakhna, `RoundTrip.step`, jisse do objects ek hi jagah aage badhate hain. Doosri galti ant par step ko 0 karna, jisse safar phir shuru ho jaata hai.

**Iterator wo object hai jo apni jagah khud yaad rakhta hai.**
