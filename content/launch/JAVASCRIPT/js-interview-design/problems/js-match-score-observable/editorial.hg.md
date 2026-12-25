## Samasya

**Aisi lazy stream kaise likhein jiske operators source ko rok dein aur use theek ek baar saaf karein?**

```text
Input                           Output
1 8                             made big starts 0
5                               sub tv starts 1 pushed 0
make big live map 10 filter 2   tv 14
sub tv big                      stop 1
ball 4                          starts 1 pushed 0
ball 3
off tv
off tv
ball 6
count
```

Sample 1 mein `make` sirf chain ka naksha banata hai. Subscribe live producer ko ek baar chalata hai. 4 se 14 banta hai aur nikalta hai, 3 se 13 banta hai aur chhoot jaata hai, aur `off` screen ko feed se hataata hai.

## Samasya samjho

- Har subscribe ek naya run hai, naye counters ke saath.
- Past producer synchronous hai: uski saari values `subscribe` ke return se pehle aa jaati hain.

> **Note:** isi liye band karna aur teardown ek hi step nahi ho sakte.

## Hal tak pahuncho

### Example 1: neeche se loop rokna

Past values 7, 8, 9 aur view `map 1 take 1` lo. Subscribe source tak jaata hai, jiska loop 7 bhejta hai. `map` 8 banata hai, `take` use aage dekar complete hota hai. Loop `map` aur `take` se hokar `closed` padhta hai, `true` dekhkar rukta hai. Producer teardown return karta hai aur wo turant chalta hai.

**Kyun ye example?** source ek value ke baad ruk gaya jabki use `take` ka pata hi nahi.

### Brute force

Saari values array mein bharo, phir array par map, filter aur take lagao. Ye live feed ke saath nahi chal sakta aur ek value chahiye tab bhi saari past values padhta hai.

### Optimal

`subscribe` observer ko apne `closed` flag wale subscriber mein lapet-ta hai, aur observer ka `closed` bhi poochta hai. Operators naye observables hain jinka producer purane ko subscribe karta hai, `closed` upar pahunchata hai, aur `unsubscribe` ko teardown banakar return karta hai. Producer ke return par teardown rakho aur pehle se band ho to turant chalao. `take` ka counter producer ke andar rakho. Har value par har layer ki ek call hoti hai.

## Code likho

Ek `Observable` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(total values * depth) hai aur extra space O(subscribers * depth) hai.

Aam galti: ye maan lena ki `complete()` ke waqt teardown maujood hai; synchronous source mein wo abhi aaya hi nahi.

**Band hona chain mein upar jaata hai, aur teardown ek baar chalta hai, jaldi ya der se.**
