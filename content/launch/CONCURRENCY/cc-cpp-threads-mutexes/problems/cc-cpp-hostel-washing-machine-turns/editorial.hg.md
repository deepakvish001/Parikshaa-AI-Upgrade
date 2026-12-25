## Samasya

**`k` threads `m` machines kaise share karein aur machines phir bhi saath chalein?**

```text
Input   Output
1       washed 18 peak 2 shared no
2 3
5 6 7
```

Do students do machines lete hain. Teesre ko koi free nahi milti aur wo kisi ke wapas aane tak sota hai, isliye ek saath zyada se zyada do dhote hain aur saare 18 minutes poore hote hain.

## Samasya samjho

- Free machines ki list shared data hai.
- `run` dheera hissa hai aur use shared data nahi chahiye.
- Machine wapas aane par wait karte student ko jagana padta hai.

> **Note:** mutex shared data ko cover kare, us cheez se hone wale kaam ko nahi.

## Hal tak pahuncho

### Example 1: do machines, teen students

Machines 0 aur 1 free hain. Asha lock karke 1 leti hai aur unlock karti hai. Ravi 0 leta hai. Dono saath dhote hain. Meena lock karti hai, list khaali dekhti hai aur so jaati hai, jisse mutex chhoot jaata hai. Asha khatam karke phir lock karti hai, 1 wapas deti hai, Meena ko jagati hai aur unlock karti hai. Meena 1 leti hai.

**Kyun ye example?** har step par dikhta hai ki lock kiske paas hai.

### Brute force

Poori dhulai mein lock pakde rakhna safe hai, par baaki machines khaali khadi rehti hain aur `k` washes `k` guna time lete hain.

### Optimal

`unique_lock` banao, free list khaali na hone tak wait karo, number lo aur `unlock()` karo. Dhulai chalao. Phir `lock()` karo, number wapas rakho aur `notify_one`: ek machine aayi hai to ek sleeper kaafi hai, aur sab ek hi cheez ka wait karte hain. `lock_guard` se ye nahi hota, kyunki usmein `unlock()` nahi aur use `wait` ko de nahi sakte.

## Code likho

Ek `LaundryRoom` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(k * m) hai aur extra space O(m) hai.

Aam galti: notify bhool jaana; machines se zyada students wala test phir kabhi khatam nahi hota.

**Lene ke liye lock, kaam ke liye unlock, lautane ke liye lock, phir kisi ko jagao.**
