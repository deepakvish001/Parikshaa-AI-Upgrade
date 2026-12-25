## Samasya

**Stalls ko own karna, banners share karna aur phir bhi sponsor se banner dhoondhna kaise?**

```text
Input       Output
2 2 7       1 1 1
open 1 1    1 2 1
open 2 1    1 2 1
sell 2 50   1 2 50 2 1
ask 1       0 1 1
close 1     50 0 0
close 2     none 0 0
ask 1
```

Do stalls banner 1 pakadte hain, isliye `ask 1` do holders aur total 50 dikhata hai. Dono band hone par koi holder nahi: banner destroy hota hai aur agla jawab `none` hai.

## Samasya samjho

- Stall ka ek owner hai, fair; use move karne se jagah badalti hai, object nahi.
- Banner ke utne owners hain jitne stalls aur photographer use pakde hain.

> **Note:** table ko banners dhoondhne hain, own nahi karne.

## Hal tak pahuncho

### Example 1: band hone ke paar ek photo

Sponsor 3 ka ek stall kholo: banner 1 banta hai. `photo 3` doosra holder jodta hai. `close` stall hata deta hai, par banner zinda hai. Sponsor 3 ka naya stall table entry lock karta hai aur purane total wala banner 1 paata hai. Photo na hoti to total 0 wala banner 2 milta.

**Kyun ye example?** ek bahari holder na ho to wahi commands doosra banner deti hain.

### Brute force

Numbers ke records rakho aur har sawaal par us sponsor ke stalls gino, ye yaad rakhte hue ki aakhri kab gaya. Ye dheema hai aur photographer ke saath galti aasaan hai.

### Optimal

Har rishte ko apna pointer do. `vector<unique_ptr<Stall>>` stalls own karta hai, aur `shift` ek `move` hai. Har stall ke paas `shared_ptr<Banner>` hai, isliye banner aakhri user ke saath marta hai. Sponsor table `weak_ptr<Banner>` rakhti hai: `lock()` zinda banner deta hai, aur khaali mile tabhi naya banao. Lautaye pointer ka `use_count()`, us copy ko ghata kar, holders ki ginti hai.

## Code likho

Ek `Fair` banao, input ke operations kram se us par chalao, aur har jawab print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(q) hai aur extra space O(n + m) hai.

Aam galti: `shared_ptr` ki table, jo har banner hamesha rakhti hai aur purane totals dobara deti hai.

**Pehle tay karo kaun own karta hai, kaun share aur kaun sirf dekhta hai; phir pointer chuno.**
