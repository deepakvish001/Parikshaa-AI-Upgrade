## Samasya

**Ek hi class kisi bhi type aur "best" ke kisi bhi matlab ke liye sabse achha item kaise rakhe?**

```text
Input      Output
4 5        30 1
1 30       30 1
1 45       101 1
4 101 10   101 1
4 102 10   20 30
6 20
```

45 aane par bhi 30 sabse jaldi departure rehta hai. Train 102, 101 ke barabar hai aur use nahi badalti. Copy 20 le leti hai aur original ko chhooti nahi.

## Samasya samjho

- `c(x, best)` true ka matlab `x` best se saaf achha hai.
- Board ka comparator data bhi rakh sakta hai, jaise target platform.

> **Note:** barabari best ko kabhi nahi badalti aur change mein nahi ginti.

## Hal tak pahuncho

### Example 1: platform 6 ke sabse paas

Target 6 hai. Pehle platform 1 aata hai aur best banta hai, ek change. Platform 8 sirf 2 door hai jabki 1, 5 door hai, isliye wo badal deta hai, do change. Platform 4 bhi 2 door hai: comparator false kehta hai, aur board ab bhi 8 dikhata hai.

**Kyun ye example?** barabari dikhati hai ki pehle wala item hi rehta hai.

### Brute force

Saare items rakho aur jab best chahiye list mein dhundo. Jawab wahi aate hain par memory aur time har item ke saath badhte hain.

### Optimal

Ek item rakhna kaafi hai, kyunki haarne wala item baad mein kabhi nahi jeet sakta. Template `T` aur `Compare` leta hai, aur `Compare` ka default `std::less<T>` hai, isliye `Keeper<int>` bina kuch aur likhe sabse chhota rakhta hai. Constructor comparator object rakh leta hai, to data wale comparator ka data bana rehta hai, aur board copy karne par sab copy hota hai. Changes ki ginti ye bhi batati hai ki board khaali hai, isliye koi khaas shuruati value nahi chahiye.

## Code likho

Ek `Keeper` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `T()` ko best maan kar shuru karna; tab positive departure kabhi 0 ko nahi hara paate.

**Comparator ko default wala template parameter banao, aur jo object mila hai use sambhal kar rakho.**
