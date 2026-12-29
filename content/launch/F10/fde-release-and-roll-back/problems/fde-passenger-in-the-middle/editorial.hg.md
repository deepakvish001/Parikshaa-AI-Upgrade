## Samasya

**Do mein se ek server aise band karo ki kisi passenger ko mana na ho aur koi paid sale na khoye.**

```text
Input
1
{"notice": 5, "limit": 30, "sales": [{"id": "S1", "at": -3, "takes": 10, "pays": 6}, {"id": "S2", "at": 2, "takes": 9, "pays": 4}, {"id": "S3", "at": 8, "takes": 5, "pays": 2}]}

Output
{"log": [[0, "not ready"], [5, "door closed"], [11, "stop"]], "lost": 0, "refused": 0}
```

Darwaaza 5 par band hota hai. `S1` 7 par aur `S2` 11 par khatam hoti hai, isliye server 11 par rukta hai.

## Samasya samjho

- Router ko band hone ki khabar der se milti hai. Tab tak har inkaar kisi passenger ko dikhta hai.
- Notice ke dauraan khaali server sach mein khaali nahi: koi abhi bhi aa sakta hai.
- `paid` time ke saath badalta hai, isliye aakhri nazar faisla karti hai.

> **Note:** Limit station se kiya hua waada hai. Iske bina ek bhooli hui sale raat bhar update ko shuru nahi hone deti.

## Hal tak pahuncho

### Example 1: ek shaant station

Notice 3, limit 8. Ek sale 2 par shuru hoti hai, 20 leti hai aur 4 second baad paid hoti hai. Darwaaza 3 par band. 3 se 7 tak dekhne par wo khuli milti hai. 8 par limit aa gayi; wo 6 par paid hui thi, isliye keep hoti hai, aur server 8 par rukta hai.

**Kyun ye example?** Darwaaze ke waqt sale paid nahi thi, limit ke waqt thi.

### Brute force

Sales ki poori list se aakhri ant aur stop ka second nikalo. Isse jawab saabit hota hai, par asli server ko pata nahi hota ki passenger kab khatam karega.

### Optimal

Not ready bolo, `notice` tak sleep karo, darwaaza band karo. Jab tak sales khuli hain aur ghadi `limit` se kam hai, ek ek second ka loop chalao. Khuli sales phir se poochho, paid ko keep karo, baaki cancel, stop.

## Code likho

Input padho, `shut_down` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(limit) looks per case hai aur extra space O(1) hai.

Aam galti: "Hum band ho rahe hain" soch kar pehle darwaaza band karna. Router bhejta rehta hai, aur har naye passenger ko inkaar milta hai.

**Pehle dhaara roko, phir pipe khaali karo, aur tab jaakar pump band karo.**
