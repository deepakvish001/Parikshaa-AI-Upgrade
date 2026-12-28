## Samasya

**Har bill ko uske item ka sabse naya daam do, un daamon mein se jo bill ke din tak likhe ja chuke the.**

```text
Input      Output
1          -1 40 47 47 -1
3 5 -1
5 1 1 40
5 4 9 52
5 6 7 47
5 0
5 5
5 8
5 9
6 9
```

Din 5 ko sirf daam 40 dikhta hai. Daam 47 din 7 ko likha gaya aur din 9 ko 52 likhe jaane ke baad bhi sabse achha hai, kyunki 52 ka start pehle ka hai.

## Samasya samjho

- `typed` tay karta hai ki row dikhegi ya nahi; `start` tay karta hai ki dikhne wali rows mein sabse achhi kaunsi hai.
- Bill ke din hi likhi gayi row dikhti hai.
- Jis item ki row nahi, ya jiski rows baad mein likhi gayin, uska jawab `default` hai.

> **Note:** Kai asli tables sirf `start` rakhti hain, aur phir koi nahi bata sakta ki kab kya pata tha.

## Hal tak pahuncho

### Example 1: late clerk

Ek item: A (start 2, typed 3, Rs 10), B (start 5, typed 9, Rs 14), C (start 6, typed 7, Rs 12). Typed ke kram mein A, C, B aate hain. Ab tak ka sabse achha A hai, phir C, aur B aane par bhi C. Din 8 ka bill aakhri dikhti row C paata hai: Rs 12. Din 10 ka bill wahan B paata hai, par ab tak ka sabse achha C hai: Rs 12.

**Kyun ye example?** Yahan aakhri likhi row aur sabse achhi row alag alag hain.

### Brute force

Har bill ke liye poori table padho. 20,000 rows aur 20,000 bills par ye Python loop mein 400 million jaanch hain.

### Optimal

Step 2 ke niyam se rows ko rank do. Unhe item, phir `typed` se sort karo aur sabse badi rank aage le jao. Rank mein item code guna `n` jodne se har item pichhle se upar shuru hota hai, isliye ek hi running maximum kaafi hai. Bill ke liye item aur din par binary search aakhri dikhti row deta hai, aur wahan rakha maximum jawab batata hai.

## Code likho

Input padho, `known_prices` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O((n + q) log n) hai aur extra space O(n + q) hai.

Aam galti: `start` par jodna. Training ka column us se behtar dikhta hai jo counter ke paas kabhi tha, aur kaam par jaate hi model fail hota hai.

**Ye poochho ki fact kab likha gaya, ye nahi ki kab sach tha.**
