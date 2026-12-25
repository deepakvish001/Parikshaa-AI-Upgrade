## Samasya

**Kai walkers ek badalte bagh mein ek doosre ko chhede bina kaise chalein?**

```text
Input    Output
2 2 7    1
1 2      2
3 4      1
new      4
next 1   2 7
new
next 1
next 2
peek 1
rest 1
```

Walker 1 deta hai 1 aur 2, walker 2 phir 1 se shuru karta hai. Walker 1 phir row 2 mein right se mudta hai, to `peek` 4 dikhata hai aur `rest` 4 aur 3 ginta hai.

## Samasya samjho

- Orchard sirf list rakhta hai; har position kisi walker ki hai.
- Kuch copy nahi hota, isliye baad ke badlav dikhte hain.

> **Note:** `peek` na aage badhe na walker ko khatam kare.

## Hal tak pahuncho

### Example 1: der se aayi row

Ek row `6`, ek walker. `next` 6 deta hai. `peek` `-1` deta hai, par walker khatam nahi, to `row 2` ke baad wo 2 deta hai. Agar pehle `next` ne `stop` print kiya hota to flag lag jaata aur nayi row nahi ginti.

**Kyun ye example?** yahi wo niyam hai jo saada index bhool jaata hai.

### Brute force

Har walker ke liye paar kiye pedon ki ginti rakho aur usse row aur column nikalo. Ye bhi tez hai; slow tareeka har nazar par poora saanp raasta banana hai.

### Optimal

`Orchard.__iter__` naya walker deta hai. Walker row, column aur ek flag rakhta hai. `peek` ek cell padhta hai, odd row positions par ulta. `__next__` `peek` se poochta hai; `-1` par flag lagakar raise karta hai, warna ek jagah badhta hai aur row ke end par agli row mein jaata hai.

## Code likho

Ek `Orchard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q + total trees) hai aur extra space O(walkers) hai.

Aam galti: orchard ko hi iterator bana dena, jisse `zip(orchard, orchard)` ek hi position baantta hai.

**Collection walkers banata hai; walker apni jagah khud yaad rakhta hai.**
