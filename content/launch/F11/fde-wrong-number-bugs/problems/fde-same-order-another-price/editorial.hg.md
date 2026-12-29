## Samasya

**Har order ko uska apna daam do, aur dheemi price book se jitna ho sake kam poocho.**

```text
Input
1
{"zones": {"Haldwani": "plain"}, "book": [["C1", 500, "plain", false, 30000], ["C1", 1000, "plain", false, 55000], ["R7", 200, "plain", false, 6000]], "orders": [{"no": 101, "branch": "Haldwani", "day": "2026-03-13", "lines": [{"item": "C1", "size": 500, "qty": 2}, {"item": "R7", "size": 200, "qty": 10}]}, {"no": 102, "branch": "Haldwani", "day": "2026-03-13", "lines": [{"item": "C1", "size": 500, "qty": 1}, {"item": "C1", "size": 1000, "qty": 1}]}]}

Output
{"asked": 3, "orders": [{"no": 101, "total": 120000, "unpriced": []}, {"no": 102, "total": 85000, "unpriced": []}]}
```

Ek hi branch aur ek hi din hai, isliye sawaal alag karne ko item aur size kaafi hain. Chaar lines ke liye book se teen baar poocha gaya, aur totals 120000 aur 85000 hain.

## Samasya samjho

- Chaar values milkar ek sawaal banati hain: item, size, zone, aur weekend hai ya nahi.
- `None` ka matlab hai ki book mein daam nahi. Ise bhi daam ki tarah yaad rakha jaata hai.
- Har raat khaali yaaddasht se shuru hoti hai.

> **Note:** "Akela sahi, bheed mein galat" ka matlab hai ki pehle ki kisi request se kuch bacha hua hai. Customer se kaho ki wahi ek case akela bheje: ye test ek ghante ki padhai ke barabar hai.

## Hal tak pahuncho

### Example 1: ek cake, do zone

Shehar 500 g wala C1 poochta hai aur 300 milta hai. Phir pahaad poochta hai. Key mein sirf item aur size ho to turant 300 mil jaata hai, jabki book 340 kehti. Key mein zone ho to jawab abhi nahi hai, isliye book se poocha jaata hai.

**Kyun ye example?** Sirf doosra order galat hai, aur sirf pehle ki wajah se.

### Brute force

Har line ka poora sawaal likho aur use ab tak pooche gaye sawaalon ki seedhi list mein dhoondo. Ye sahi hai, par har line ke liye list shuru se padhi jaati hai.

### Optimal

Ek dict rakho jiski key chaaron values ka tuple ho. Tabhi poocho jab key usme na ho. Tuple apne hisse alag rakhta hai, aur `key not in known` yaad rakhe hue `None` ko bhi jawab maanta hai.

## Code likho

Input padho, `price_orders` ko call karo, aur jo wo lautaye use print karo.

[[code-tabs]]

## Jaancho aur seekho

Time complexity O(l) per night, for l lines in all hai aur extra space O(q), for q different questions hai.

Aam galti: Sirf zone jodna, kyunki shikayat pahaad ki thi. Agli shikayat phir Saturday ko aati hai.

**Yaad rakhe jawab ki key poora sawaal hoti hai.**
