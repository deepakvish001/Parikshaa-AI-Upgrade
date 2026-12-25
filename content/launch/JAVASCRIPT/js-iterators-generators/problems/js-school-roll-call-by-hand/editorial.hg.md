## Samasya

**Roll numbers ki iterable range haath se kaise likhein, taaki har padhne wale ki apni jagah ho?**

```text
Input    Output
5 4 13   5 false
5        9 false
make 0   13 false
next 0   - true
next 0
next 0
next 0
```

List 5, 9, 13 hai. Teen calls inhe `done` false ke saath deti hain, aur chauthi call bina value ke `done` true deti hai.

## Samasya samjho

- Object poori list hai; iterator us list ki ek reading hai.
- Sirf maange gaye numbers banane hain, kyunki list bahut badi ho sakti hai.

> **Note:** `take` aur `rest` `for...of` use karte hain, jo `[Symbol.iterator]()` call karta hai aur phir baar baar `next()`.

## Hal tak pahuncho

### Example 1: do padhne wale

`first` 2, `step` 3, `last` 8 lo. Iterator A banta hai aur 2, phir 5 deta hai. Ab iterator B banta hai; uski apni jagah hai, to wo 2 deta hai. A 8 deta hai, aur uski agli call `done` batati hai. B abhi 5 par hai.

**Kyun ye example?** isse dikhta hai ki jagah iterator ki hoti hai, list ki nahi.

### Brute force

Har roll number array mein bharo aur `array[Symbol.iterator]()` return karo. Chhoti list par sahi hai, par trillions numbers wali list memory mein kabhi nahi aayegi.

### Optimal

`[Symbol.iterator]()` ke andar `first` ko ek local variable mein copy karo aur do methods wala object return karo. `next()` dekhta hai ki variable `last` se aage to nahi; agar hai to bina kuch badle `{ value: undefined, done: true }` deta hai, isliye baad ki har call wahi kehti hai. Warna number deta hai aur `step` jodta hai. Doosra method `[Symbol.iterator]()` `this` return karta hai, taaki `for...of` aadha padha iterator aage padh sake.

## Code likho

Ek `RollCall` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) per number hai aur extra space O(1) hai.

Aam galti: current number ko `RollCall` object par rakhna. Do iterators wale pehle hi test mein ek doosre ke numbers kha jaata hai.

**Iterable iterators banata hai; iterator jagah yaad rakhta hai.**
