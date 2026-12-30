## Samasya

**Aisi machine, replicas ki ginti aur `batch_ms` dhoondo jo lookups utha lein, replicas ko primary ke paas rakhein aur budget me rahein.**

```text
Input
2
{"lookups": 6000, "desk": 200, "writes": 20, "write_units": 3, "batch_units": 10, "apply_ms": 10, "limit_ms": 100, "machines": [[2000, 90], [5000, 190]], "budget": 550}
{"lookups": 6000, "desk": 200, "writes": 300, "write_units": 3, "batch_units": 10, "apply_ms": 10, "limit_ms": 100, "machines": [[2000, 90], [5000, 190]], "budget": 800}

Output
{"machine": 0, "replicas": 5, "batch_ms": 30}
primary:ok replicas:ok behind:ok cost:ok
{"machine": 1, "replicas": 3, "batch_ms": 10}
primary:ok replicas:ok behind:ok cost:ok
```

Writes kam hon to chhoti machines jeetti hain; writes zyada hon to wo copy karne me hi bhar jaati hain, aur kam badi machines sasti padti hain.

## Samasya samjho

- Saare writes har replica par phir se hote hain, isliye machine ka sirf baaki hissa patients ke kaam aata hai.
- `batch_ms` ka asar do jagah hota hai: delay me, aur replica ke kaam me.
- Replicas badhane se primary kabhi halka nahi hota.

> **Note:** Staff primary se padhta hai kyunki jisne abhi booking ki hai wo unki screen par dikhna chahiye. Patients thodi der ka farak seh sakte hain.

## Hal tak pahuncho

### Example 1: replica par bachi jagah

Ek replica har second 1000 units kar sakti hai aur 800 use kar sakti hai. Writes 300 lete hain. Ek batch 4 units leta hai: har 10 ms par ye 400 har second hai aur lookups ke liye 100 bachti hain. Har 40 ms par ye 100 hai aur 400 bachti hain, isliye ek chauthai replicas kaafi hain.

**Kyun ye example?** Tees ms zyada delay chaar me se teen machines bacha deta hai. Uski ijaazat hai ya nahi, ye sirf limit batati hai.

### Brute force

5 machines, replicas ki 60 gintiyan aur `batch_ms` ki 500 values milakar har case me 150000 design bante hain, aur har ek exact fractions se chalta hai.

### Optimal

Pehle ek machine aur ek `batch_ms` maan lo. Tab delay limit batati hai ki replica kitni busy ho sakti hai, aur 80% doosri limit hai; dono me se chhoti lo. Us kaam me se writes aur batches ghatao. Baaki lookups ke liye hai, aur ek division se pata chalta hai ki kam se kam kitni replicas chahiye. Usse zyada replicas sirf kharcha badhati hain. Sabse achha `batch_ms` kahin beech me hota hai aur har `need` ke saath badalta hai, isliye sab aazmao.

## Code likho

Input padho, `plan` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(machines · batch) hai aur extra space O(1) hai.

Aam galti: Pehle load ke liye size tay karna aur `batch_ms` baad me chunna. 80% busy replica apne batches khaali replica se paanch guna dheeme lagati hai, isliye delay pehle hisaab me hi hona chahiye.

**Data jitna naya chahiye, har replica par utna zyada kaam hota hai, isliye `batch_ms`, machine aur replicas ek saath chuno.**
