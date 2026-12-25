## Samasya

**Har gaon ke liye wo sabse kam shuru ka charge nikalo jisse gaon n tak pahunch sako.**

```text
Input     Output
4 4 10    8 3 8 0
5 9 2 4
1 2 1
2 3 2
3 4 6
1 4 12
```

Jawab 8, 3, 8 aur 0 gaon n se ulta chalne se aate hain. Gaon 2 sasta hai kyunki gaon 3 wali utraai battery bhar deti hai.

## Samasya samjho

- Sadak ka kharcha uski lambai aur unchai ka badlav milakar hai.
- Charge kabhi C se upar aur 0 se neeche nahi jaata.
- Gaon n ko 0 chahiye.

> **Note:** Loop se kuch nahi milta: use poora ghumne ka kharcha uski total lambai hai, jo positive hai.

## Hal tak pahuncho

### Example 1: ek chadhai aur ek lambi utraai

Gaon 1, 2, 3 ki unchai 10, 40, 0 hai, aur sadkein 1-2 aur 2-3 lambai 2 ki. 2 se 3 ka kharcha −38 hai, to gaon 2 ko 0 chahiye. 1 se 2 ka kharcha 32 hai, to gaon 1 ko 32 chahiye: utraai bahut der se aati hai.

**Kyun ye example?** Isse dikhta hai ki route me baad ka fayda pehle ki chadhai ka kharcha nahi de sakta.

### Brute force

Har sadak se baar-baar behtar karo jab tak kuch na badle. Isme n sweeps lag sakte hain, har ek m sadkon ka, jo limits par bahut slow hai.

### Optimal

Ulta chalo. Agar v ko `need_v` chahiye, to u ko sadak lene ke liye `max(0, len + h_v − h_u + need_v)` chahiye, aur ye C se bada ho to sadak bekaar hai. Kharcha kabhi negative hota hai, to sirf need ka order fail hota hai. Par unchai jodo: nayi need plus `h_u` kam se kam `len + h_v + need_v` hai, jo v ki key se badi hai. To keys sirf badhti hain, aur need plus unchai wala Dijkstra sahi hai.

## Code likho

Input padho, `leastCharge` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

[[visual:apple-tempo-charges-on-way-dow-run]]

Time complexity O((n + m) log m) hai aur extra space O(n + m) hai.

Aam galti: pehle poore route ka kharcha jodna aur sirf aakhir me zero par kaatna.

**Jab kharcha positive lambai plus potential ka badlav ho, to key me potential jodo.**
