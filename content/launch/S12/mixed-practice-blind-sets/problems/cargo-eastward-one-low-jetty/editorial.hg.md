## Samasya

**Island 1 se n tak saamaan ka sabse sasta raasta batao jab zyada se zyada ek hop neeche wali jetty par ja sake.**

```text
Input     Output
4         17
0 2 5 9
3 5 1 4
4 1 2 9
0 1 1 1
```

Best raasta island 2 tak jaata hai aur phir chhoot use karke island 4 ki neechi jetty par utarta hai.

## Samasya samjho

- Rate us island ki boat ka lagta hai jahan se nikalte ho.
- Barabar height chalti hai.
- Chhoot kisi bhi ek hop par lag sakti hai, ya bilkul nahi.

> **Note:** Seedha hop hamesha allowed hai, to jawab hota hi hai.

## Hal tak pahuncho

### Example 1: ek island ek line ki tarah

x = 4 wala island 10 me pahuncha aur rate 3 hai, to jagah X par 10 + 3(X - 4) = 3X - 2. x = 6 wala 30 me pahuncha aur rate 1, to X + 24. X = 10 par pehla 28 aur doosra 34, par X = 20 par pehla 58 aur doosra 44.

**Kyun ye example?** Kaunsa island best hai ye manzil par nirbhar hai, to group ka ek minimum kaafi nahi.

### Brute force

Har island ke liye har pichhla island, dono states ke saath. Sabse bade size par ye Python me lagbhag paanch crore jodiyan hain.

### Optimal

clean[i] aur used[i] rakho. Normal hop me clean, clean se aur used, used se aata hai, un j par jinka h[j] zyada se zyada h[i] ho. Exception me used, kisi bhi pichhle j ke clean se aata hai; upar wale hop par ise lagne dene se kuch nahi badalta. Har j line r[j]X + cost[j] - r[j]x[j] hai. Height ranks par Fenwick tree ke har node me un x values par Li Chao tree hai jo wahan poochhi jaayengi. Ek aur Li Chao tree saari clean lines rakhta hai. Islands paschim se poorab process hote hain, to sirf pichhle maujood hain.

## Code likho

Input padho, `cheapestCargo` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:cargo-eastward-one-low-jetty-run]]

Time complexity O(n log² n) hai aur extra space O(n log² n) or less hai.

Aam galti: height group ka sirf sabse sasta island rakhna, ya aage ke normal hops me used state kho dena.

**Order wali shart aur linear cost milkar line containers ka tree banate hain.**
