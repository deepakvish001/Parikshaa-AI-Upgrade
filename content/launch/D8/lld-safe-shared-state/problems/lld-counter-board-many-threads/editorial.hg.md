## Samasya

**Kai threads ko naam wale counters badalne do, aise ki koi change khoye nahi aur alag counters wait na karein.**

```text
Input            Output
8                5
board tea milk   -1
add tea 5 10     5
add tea 6 10     -1
value tea        5
value ghee       0
take tea         0
value tea
value milk
```

Limit 10 hai isliye rule 11 ko mana karta hai, aur tea 5 par rehta hai. Anjaan naam -1 deta hai, aur `take` 5 dekar 0 chhodta hai.

## Samasya samjho

- `change` ek compound action hai: read, rule se sawaal, write. Ye ek hi step jaisa dikhna chahiye.
- `take` bhi aisa hi hai: ek read aur ek write.
- Counters ka set constructor mein tay ho jaata hai, isliye naam dhoondhne ke liye lock nahi chahiye.

> **Note:** Lock data ko tabhi bachata hai jab data chhoone wala har koi wahi lock le.

## Hal tak pahuncho

### Example 1: gate ka counter jisme ek ki jagah bachi hai

Counter 4 par hai aur limit 5 hai. Thread A 4 padhta hai, aur uska rule sochta hai. Thread B ko wahi counter chahiye, wo wait karta hai. A 5 rakhkar lock chhodta hai. B 5 padhta hai aur use mana hota hai. Agar B ne bhi 4 padha hota to dono andar aa jaate.

**Kyun ye example?** Isse dikhta hai ki rule sochte waqt lock band kyun rehna chahiye.

### Brute force

Har method par `synchronized` laga do. Numbers sahi hain, kyunki sabka ek hi lock hai. Par slow rule chalte waqt poore board ka lock band rehta hai, isliye milk ka change tea ke change ka wait karta hai.

### Optimal

Har counter ko apna chhota object do aur usi ko lock banao. `change` object dhoondhta hai, lock leta hai, rule se poochta hai, jawab rakhta hai aur lock chhodta hai. `value` aur `take` bhi usi object par lock lete hain. Ye shape code mein bata deti hai ki kya saath rehta hai: value aur uska lock ek hi jagah hain, aur bahar se koi kisi tak nahi pahunchta.

```text
  CounterBoard                         Counter (private)
  names -> counters  ----------- 1..6  value
  value(name)                          guarded by its own lock
  change(name, rule) --+
  take(name)           |               «interface»
                       +-------------> Rule
                          asks once    next(now)
```

## Code likho

Ek `CounterBoard` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(1) for a call hai aur extra space O(n) hai.

Aam galti: Har step ko alag se safe banana. Lock mein read, phir rule, phir lock mein write sambhla hua lagta hai, par do threads wahi value padh sakte hain. `AtomicLong` ke `updateAndGet` ki dikkat alag hai: wo rule se dobara pooch sakta hai. Aur `ConcurrentHashMap.compute` doosre naamon ko bhi rok sakta hai.

**Poore faisle par lock lo, aur sirf us cheez par jiska faisla hai.**
