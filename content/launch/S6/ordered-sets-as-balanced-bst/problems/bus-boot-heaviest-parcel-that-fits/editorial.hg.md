## Samasya

**Har bus me sabse bhaari fit hone wala parcel chadhate raho aur ginti aur bachi jagah batao.**

```text
Input       Output
10          2 10
parcel 40   2 0
parcel 25   0 20
parcel 10   2 70
parcel 30
parcel 25
bus 60
bus 55
bus 20
parcel 5
bus 100
```

40, 30, 25, 25 aur 10 wait kar rahe hain. 60 ki dikki 40 aur phir 10 leti hai, 10 bachta hai. 55 ki dikki 30 aur 25 theek-theek le leti hai.

## Samasya samjho

- Stand par parcels ek bus se doosri tak rukte hain.
- Niyam tay hai: sabse bhari dikki dhoondhna kaam nahi hai.
- Weights repeat ho sakte hain.

> **Note:** Ek bus hazaron parcels le sakti hai, par phir wo baad ki har bus ke liye gaye.

## Hal tak pahuncho

### Example 1: do buses, paanch parcels

2, 3, 3, 8, 9 wait kar rahe hain aur bus 14 ki hai: 9 lo, jagah 5; 3 lo, jagah 2; 2 lo, jagah 0. Teen parcels hue. Ab 7 ki bus 3 aur 8 dekhti hai, 3 leti hai, 4 bachta hai.

**Kyun ye example?** Jagah ghatne par search neeche khisakti hai, aur doosri bus bache hue par kaam karti hai.

### Brute force

Sabse bhaari fit hone wala dhoondhne ke liye har parcel scan karo, aur har load par dohrao. 60000 parcels aur bahut buses me ye billions of steps hai.

### Optimal

Multiset weights ko sorted rakhta hai. `room` tak ka sabse bhaari wala `upper_bound(room)` se theek pehle ka element hai. Use lo, wahi ek copy erase karo, room ghatao aur phir dhoondho. Har safal search ek parcel hamesha ke liye hatati hai, aur har bus ki sirf ek search fail hoti hai, to dono zyada se zyada `q` hain. Kul O(q log q). Java me counts wala TreeMap aur `floorKey` lo.

## Code likho

Input padho, `loadBuses` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:bus-boot-heaviest-parcel-that-run]]

Time complexity O(q log q) in all hai aur extra space O(q) hai.

Aam galti: set par bhaari se halke tak ek baar chalna aur har parcel check karna. Jo bahut bhaari hain wo har bus me dobara dekhe jaate hain.

**Jo fit nahi hote unke upar se chalne ke bajaye seedha fit hone wali sabse badi value par kudo.**
