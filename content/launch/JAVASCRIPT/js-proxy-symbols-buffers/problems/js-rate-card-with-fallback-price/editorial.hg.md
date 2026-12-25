## Samasya

**Cards ko chhede bina, view un naamon ka jawab kaise de jo kisi card mein nahi?**

```text
Input         Output
10 2 5        5
h letter 5    40
b parcel 40   50
get letter    50
get parcel    no
get speed     calls 2
get speed     own parcel=40
has speed
```

`letter` prototype se head office se aata hai. `speed` kisi card par nahi, to dono reads 10 guna 5 deti hain, fallback do baar chalta hai aur `own` mein sirf `parcel` hai.

## Samasya samjho

- Missing ka matlab `name in card` false hai, value ka falsy hona nahi.
- Fallback har read par banta hai aur uske baad phenk diya jaata hai.

> **Note:** `in` aur `Reflect.has` poori prototype chain mein dhoondte hain.

## Hal tak pahuncho

### Example 1: aisi price jo sach mein zero hai

Head office card mein `seal` ki value 0 hai. `view.seal` padhne par trap chalta hai. `Reflect.has(card, "seal")` true hai, kyunki lookup prototype tak jaata hai. To `Reflect.get` return karte hain, jo 0 deta hai. `value || fallback(name)` jaisa test is free service par charge laga deta.

**Kyun ye example?** "aisa naam hai kya" aur "uski value kya hai" do alag sawaal hain.

### Brute force

Dono cards ki saari prices wala naya object banao aur default jodo. Par default un naamon par nirbhar hai jo baad mein aate hain, aur head office ka badlaav copy tak nahi pahunchta.

### Optimal

Sirf read badalni hai, isliye proxy mein ek hi trap hai, `get`. `Reflect.has(target, name)` true ho to `Reflect.get(target, name, receiver)` return karo. Warna `fallback(name)` do aur kuch store mat karo. Write, delete aur `in` par trap nahi, to wo card par normal chalte hain, aur head office kabhi bhi apni card badal sakta hai.

## Code likho

Input padho, `withFallback` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(1) hai.

Aam galti: `Object.hasOwn` use karna; wo inherited prices nahi dekhta, to head office ki har price fallback ban jaati hai.

**Ye poochho ki naam hai ya nahi, ye nahi ki value khaali lagti hai.**
